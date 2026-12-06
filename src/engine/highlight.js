// Лёгкая клиентская подсветка синтаксиса (HTML / CSS / JS / XML) в палитре Material You

function esc(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function highlightMarkup(code) {
  let out = ''
  let i = 0
  const len = code.length

  while (i < len) {
    if (code.startsWith('<!--', i)) {
      const end = code.indexOf('-->', i + 4)
      const slice = end === -1 ? code.slice(i) : code.slice(i, end + 3)
      out += `<span class="tok-comment">${esc(slice)}</span>`
      i += slice.length
      continue
    }

    if (code.startsWith('<?', i)) {
      const end = code.indexOf('?>', i + 2)
      const slice = end === -1 ? code.slice(i) : code.slice(i, end + 2)
      out += `<span class="tok-meta">${esc(slice)}</span>`
      i += slice.length
      continue
    }

    if (code[i] === '<') {
      const end = code.indexOf('>', i + 1)
      if (end !== -1) {
        const tagRaw = code.slice(i, end + 1)
        out += formatTag(tagRaw)
        i = end + 1
        continue
      }
    }

    // HTML entity (&nbsp;, &mdash;, &#151;)
    if (code[i] === '&') {
      const m = code.slice(i).match(/^&(?:#\d+|[a-zA-Z]+);/)
      if (m) {
        out += `<span class="tok-entity">${esc(m[0])}</span>`
        i += m[0].length
        continue
      }
    }

    out += esc(code[i])
    i++
  }

  return out
}

function formatTag(tagRaw) {
  const m = tagRaw.match(/^<(\/?)([A-Za-z0-9:_-]+)([\s\S]*?)(\/?)>$/)
  if (!m) return esc(tagRaw)
  const [, slash, name, rest, selfClose] = m

  const attrsHtml = rest.replace(
    /(\s+)([A-Za-z0-9:_-]+)(?:(\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g,
    (_, sp, attr, eq, dq, sq, bare) => {
      let res = `${sp}<span class="tok-attr">${esc(attr)}</span>`
      if (eq !== undefined) {
        const val = dq !== undefined ? `"${dq}"` : sq !== undefined ? `'${sq}'` : bare
        res += `<span class="tok-punct">${esc(eq)}</span><span class="tok-str">${esc(val)}</span>`
      }
      return res
    }
  )

  return `<span class="tok-punct">&lt;${slash}</span><span class="tok-tag">${esc(name)}</span>${attrsHtml}<span class="tok-punct">${selfClose}&gt;</span>`
}

function highlightCss(code) {
  return code
    .split(/\r?\n/)
    .map((line) => {
      const trimmed = line.trim()
      if (!trimmed) return ''
      if (trimmed.startsWith('/*')) {
        return `<span class="tok-comment">${esc(line)}</span>`
      }
      if (trimmed.includes('{')) {
        const idx = line.indexOf('{')
        const sel = line.slice(0, idx)
        const rest = line.slice(idx)
        return `<span class="tok-tag">${esc(sel)}</span><span class="tok-punct">${esc(rest)}</span>`
      }
      if (trimmed === '}') {
        return `<span class="tok-punct">${esc(line)}</span>`
      }
      const colonIdx = line.indexOf(':')
      if (colonIdx !== -1) {
        const prop = line.slice(0, colonIdx)
        const valRaw = line.slice(colonIdx + 1)
        const valColored = esc(valRaw).replace(
          /(#[0-9a-fA-F]{3,6}\b|\b\d+(?:px|%)?\b|rgb\([^)]+\)|url\([^)]+\))/g,
          '<span class="tok-num">$1</span>'
        )
        return `<span class="tok-attr">${esc(prop)}</span><span class="tok-punct">:</span><span class="tok-str">${valColored}</span>`
      }
      return esc(line)
    })
    .join('\n')
}

function highlightJs(code) {
  const escaped = esc(code)
  return escaped.replace(
    /("[^"]*?"|'[^']*?'|\b(?:function|var|if|else|return)\b|\b(?:document|alert|style|display|value)\b)/g,
    (match) => {
      if (match.startsWith("'") || match.startsWith('"')) {
        return `<span class="tok-str">${match}</span>`
      }
      if (/^(function|var|if|else|return)$/.test(match)) {
        return `<span class="tok-attr">${match}</span>`
      }
      return `<span class="tok-tag">${match}</span>`
    }
  )
}

export function highlightCode(content, filename = '') {
  const ext = filename.split('.').pop().toLowerCase()
  if (ext === 'css') return highlightCss(content)
  if (ext === 'js') return highlightJs(content)
  return highlightMarkup(content)
}
