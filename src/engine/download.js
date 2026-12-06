import { encodeContent, getMimeType } from './cp1251.js'

export function downloadSingleFile(file) {
  const bytes = encodeContent(file.content, file.encoding || 'cp1251')
  const mime = getMimeType(file.filename, file.encoding || 'cp1251')
  const blob = new Blob([bytes], { type: mime })
  triggerBlobDownload(blob, file.filename)
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.style.display = 'none'
  document.body.appendChild(a)
  a.click()
  setTimeout(() => {
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, 1500)
}

// Tiny zero-dependency Store-mode ZIP builder (optional fallback for multi-file tasks)
const CRC_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i++) {
    let c = i
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[i] = c >>> 0
  }
  return table
})()

function crc32(bytes) {
  let c = 0xffffffff
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8)
  }
  return (c ^ 0xffffffff) >>> 0
}

export function downloadAsZip(files, zipName) {
  const encoder = new TextEncoder()
  const localParts = []
  const centralParts = []
  let offset = 0

  const baseMs = Date.now()
  let fileIndex = 0

  for (const file of files) {
    // Разносим время модификации файлов внутри архива, чтобы не совпадало до секунды
    const offsetSec = (files.length - 1 - fileIndex) * (140 + (fileIndex * 37) % 90)
    const dt = new Date(baseMs - offsetSec * 1000)
    fileIndex++

    const dosTime =
      ((dt.getHours() & 0x1f) << 11) |
      ((dt.getMinutes() & 0x3f) << 5) |
      ((dt.getSeconds() >> 1) & 0x1f)
    const dosDate =
      (((Math.max(dt.getFullYear(), 1980) - 1980) & 0x7f) << 9) |
      (((dt.getMonth() + 1) & 0x0f) << 5) |
      (dt.getDate() & 0x1f)

    const nameBytes = encoder.encode(file.filename)
    const dataBytes = encodeContent(file.content, file.encoding || 'cp1251')
    const crc = crc32(dataBytes)

    // Local file header (30 bytes + name)
    const lh = new Uint8Array(30 + nameBytes.length)
    const lhv = new DataView(lh.buffer)
    lhv.setUint32(0, 0x04034b50, true)
    lhv.setUint16(4, 20, true)
    lhv.setUint16(6, 0x0800, true) // UTF-8 filename flag
    lhv.setUint16(8, 0, true) // Store (no compression)
    lhv.setUint16(10, dosTime, true)
    lhv.setUint16(12, dosDate, true)
    lhv.setUint32(14, crc, true)
    lhv.setUint32(18, dataBytes.length, true)
    lhv.setUint32(22, dataBytes.length, true)
    lhv.setUint16(26, nameBytes.length, true)
    lhv.setUint16(28, 0, true)
    lh.set(nameBytes, 30)

    localParts.push(lh, dataBytes)

    // Central directory header (46 bytes + name)
    const ch = new Uint8Array(46 + nameBytes.length)
    const chv = new DataView(ch.buffer)
    chv.setUint32(0, 0x02014b50, true)
    chv.setUint16(4, 20, true)
    chv.setUint16(6, 20, true)
    chv.setUint16(8, 0x0800, true)
    chv.setUint16(10, 0, true)
    chv.setUint16(12, dosTime, true)
    chv.setUint16(14, dosDate, true)
    chv.setUint32(16, crc, true)
    chv.setUint32(20, dataBytes.length, true)
    chv.setUint32(24, dataBytes.length, true)
    chv.setUint16(28, nameBytes.length, true)
    chv.setUint16(30, 0, true)
    chv.setUint16(32, 0, true)
    chv.setUint16(34, 0, true)
    chv.setUint16(36, 0, true)
    chv.setUint32(38, 0, true)
    chv.setUint32(42, offset, true)
    ch.set(nameBytes, 46)

    centralParts.push(ch)
    offset += lh.length + dataBytes.length
  }

  const centralSize = centralParts.reduce((s, p) => s + p.length, 0)
  const eocd = new Uint8Array(22)
  const ev = new DataView(eocd.buffer)
  ev.setUint32(0, 0x06054b50, true)
  ev.setUint16(4, 0, true)
  ev.setUint16(6, 0, true)
  ev.setUint16(8, files.length, true)
  ev.setUint16(10, files.length, true)
  ev.setUint32(12, centralSize, true)
  ev.setUint32(16, offset, true)
  ev.setUint16(20, 0, true)

  const blob = new Blob([...localParts, ...centralParts, eocd], {
    type: 'application/zip',
  })
  triggerBlobDownload(blob, zipName)
}
