// Движок живого превью сгенерированных работ (только для отображения в iframe,
// исходные скачиваемые файлы никак не изменяются).

function svgToDataUri(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`
}

function makePlaceholderSvg(path) {
  const lower = path.toLowerCase()
  const label = path.split('/').pop() || path

  // Тёмный фон для ПР 8 (img.htm) и ПР 10 (table.htm)
  if (lower.includes('back.jpg')) {
    return svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
        <defs>
          <radialGradient id="g" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stop-color="#262042"/>
            <stop offset="100%" stop-color="#111022"/>
          </radialGradient>
        </defs>
        <rect width="160" height="160" fill="url(#g)"/>
        <circle cx="32" cy="40" r="1.2" fill="#8A7FC8" opacity="0.35"/>
        <circle cx="118" cy="28" r="1.5" fill="#8A7FC8" opacity="0.28"/>
        <circle cx="90" cy="112" r="1.2" fill="#8A7FC8" opacity="0.32"/>
        <circle cx="140" cy="136" r="1" fill="#8A7FC8" opacity="0.25"/>
      </svg>
    `)
  }

  // Текстура бумаги для ПР 10 (table.htm)
  if (lower.includes('paper.jpg')) {
    return svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
        <rect width="120" height="120" fill="#F6F1E4"/>
        <path d="M0 30 H120 M0 60 H120 M0 90 H120" stroke="#E8DFCB" stroke-width="1" opacity="0.55"/>
      </svg>
    `)
  }

  // Широкая шапка для ПР 11 (baikal.htm)
  if (lower.includes('header.jpg')) {
    return svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="760" height="120" viewBox="0 0 760 120">
        <defs>
          <linearGradient id="bh" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1E4E79"/>
            <stop offset="55%" stop-color="#2C7DA0"/>
            <stop offset="100%" stop-color="#468FAF"/>
          </linearGradient>
        </defs>
        <rect width="760" height="120" fill="url(#bh)"/>
        <path d="M0 95 Q190 60 380 88 T760 80 L760 120 L0 120 Z" fill="#0F2D4A" opacity="0.45"/>
        <text x="742" y="106" text-anchor="end" fill="#E0F2FE" opacity="0.7" font-family="sans-serif" font-size="12">${label}</text>
      </svg>
    `)
  }

  // Боковой фон кота для ПР 7 (cats.htm) — реальный размер CSS/images/cat.png: 121x111
  if (lower.includes('cat.png')) {
    return svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="121" height="111" viewBox="0 0 121 111">
        <rect x="4" y="4" width="113" height="103" rx="14" fill="#F7D8DC" stroke="#DFB4BB" stroke-width="2"/>
        <circle cx="60" cy="54" r="24" fill="#D49AA4"/>
        <polygon points="39,39 45,18 56,33" fill="#D49AA4"/>
        <polygon points="81,39 75,18 64,33" fill="#D49AA4"/>
        <circle cx="52" cy="52" r="3" fill="#4A2C32"/>
        <circle cx="68" cy="52" r="3" fill="#4A2C32"/>
        <text x="60" y="96" text-anchor="middle" fill="#6D444C" font-family="monospace" font-size="10">${label}</text>
      </svg>
    `)
  }

  // Кнопка-картинка Валаама (ПР 12) — реагирует на hover!
  if (lower.includes('valaam_gray.gif')) {
    return svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="150" height="44" viewBox="0 0 150 44">
        <rect x="1" y="1" width="148" height="42" rx="8" fill="#E2E4E9" stroke="#9EA3B0" stroke-width="1.5"/>
        <text x="75" y="26" text-anchor="middle" fill="#4B505C" font-family="sans-serif" font-size="13" font-weight="600">Валаам (gray)</text>
      </svg>
    `)
  }

  if (lower.includes('valaam.gif')) {
    return svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="150" height="44" viewBox="0 0 150 44">
        <rect x="1" y="1" width="148" height="42" rx="8" fill="#1D63B8" stroke="#0B3E7D" stroke-width="1.5"/>
        <text x="75" y="26" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="13" font-weight="600">Валаам (color)</text>
      </svg>
    `)
  }

  // Обычные иллюстрации (фото, цветы, портреты)
  const isSmall = lower.includes('.gif') || lower.includes('salad') || lower.includes('ceasar')
  const w = isSmall ? 128 : 168
  const h = isSmall ? 92 : 114
  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="8" fill="#E8EDF5" stroke="#B8C4D9" stroke-width="1.5"/>
      <circle cx="${Math.round(w * 0.34)}" cy="${Math.round(h * 0.36)}" r="10" fill="#9BB3D8"/>
      <path d="M14 ${h - 26} L${Math.round(w * 0.42)} ${Math.round(h * 0.48)} L${Math.round(w * 0.66)} ${Math.round(h * 0.66)} L${Math.round(w * 0.8)} ${Math.round(h * 0.54)} L${w - 14} ${h - 26} Z" fill="#7D98C4" opacity="0.75"/>
      <text x="${Math.round(w / 2)}" y="${h - 9}" text-anchor="middle" fill="#3B4963" font-family="monospace" font-size="11">${label}</text>
    </svg>
  `)
}

function rewriteCssUrls(cssText) {
  return cssText.replace(
    /url\(\s*(['"]?)([^)'"]+)\1\s*\)/gi,
    (full, quote, rawUrl) => {
      const trimmed = rawUrl.trim()
      if (/^(https?:|data:|blob:)/i.test(trimmed)) return full
      return `url("${makePlaceholderSvg(trimmed)}")`
    }
  )
}

function rewriteHtmlAssets(htmlText, filesByName) {
  let out = htmlText

  // 1. Инлайним подключённые локальные CSS (<link ... href="...">)
  out = out.replace(
    /<link\b[^>]*href=(['"])([^'"]+)\1[^>]*>/gi,
    (match, _q, href) => {
      const name = href.trim().toLowerCase()
      const cssFile = filesByName.get(name)
      if (!cssFile) return match
      return `<style>\n${rewriteCssUrls(cssFile.content)}\n</style>`
    }
  )

  // 2. Инлайним подключённые локальные JS (<script ... src="..."></script>)
  out = out.replace(
    /<script\b[^>]*src=(['"])([^'"]+)\1[^>]*>\s*<\/script>/gi,
    (match, _q, src) => {
      const name = src.trim().toLowerCase()
      const jsFile = filesByName.get(name)
      if (!jsFile) return match
      const safeJs = jsFile.content.replace(/<\/script>/gi, '<\\/script>')
      return `<script>\n${safeJs}\n</script>`
    }
  )

  // 3. Подменяем локальные картинки в src="..." и onMouseOver/onMouseOut="this.src='images/...'"
  out = out.replace(
    /(\bsrc\s*=\s*)(['"])(images\/[^'"]+)\2/gi,
    (_m, prefix, q, path) => `${prefix}${q}${makePlaceholderSvg(path)}${q}`
  )

  // 4. В ссылках открываем в новой вкладке, чтобы клик не уводил сам iframe на внешний сайт
  out = out.replace(
    /<a\b(?![^>]*\btarget=)/gi,
    '<a target="_blank" rel="noopener noreferrer"'
  )

  return out
}

function extractTitle(html, fallback) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  if (!m) return fallback
  const cleaned = m[1].replace(/\s+/g, ' ').trim()
  return cleaned || fallback
}

function transformXmlWithXsl(xmlFile, filesByName) {
  const hrefMatch = xmlFile.content.match(/href=(['"])([^'"]+\.xsl)\1/i)
  const xslName = hrefMatch ? hrefMatch[2].toLowerCase() : null
  const xslFile = xslName ? filesByName.get(xslName) : null

  if (!xslFile || typeof DOMParser === 'undefined' || typeof XSLTProcessor === 'undefined') {
    return `<!doctype html><html><body style="font-family:sans-serif;padding:16px;color:#222">
      <p>Превью XML+XSL не поддерживается в этом браузере. Скачай файлы и открой <code>${xmlFile.filename}</code>.</p>
    </body></html>`
  }

  try {
    const parser = new DOMParser()
    const xmlDoc = parser.parseFromString(xmlFile.content, 'application/xml')
    const xslDoc = parser.parseFromString(xslFile.content, 'application/xml')
    const proc = new XSLTProcessor()
    proc.importStylesheet(xslDoc)
    const resultDoc = proc.transformToDocument(xmlDoc)
    const serializer = new XMLSerializer()
    const rawHtml = serializer.serializeToString(resultDoc)
    return rewriteHtmlAssets(rawHtml, filesByName)
  } catch {
    return `<!doctype html><html><body style="font-family:sans-serif;padding:16px;color:#222">
      <p>Не удалось собрать XSL-превью для <code>${xmlFile.filename}</code>.</p>
    </body></html>`
  }
}

/**
 * Возвращает список вариантов живого превью для выбранной работы:
 * [{ filename, title, html }]
 */
export function buildPreviewVariants(files) {
  const filesByName = new Map()
  for (const f of files) {
    filesByName.set(f.filename.toLowerCase(), f)
  }

  const htmFiles = files.filter((f) => /\.html?$/i.test(f.filename))
  if (htmFiles.length) {
    return htmFiles.map((f) => {
      const html = rewriteHtmlAssets(f.content, filesByName)
      return {
        filename: f.filename,
        title: extractTitle(html, f.filename),
        html,
      }
    })
  }

  const xmlFiles = files.filter((f) => /\.xml$/i.test(f.filename))
  if (xmlFiles.length) {
    return xmlFiles.map((f) => {
      const html = transformXmlWithXsl(f, filesByName)
      return {
        filename: f.filename,
        title: extractTitle(html, f.filename),
        html,
      }
    })
  }

  return []
}
