import { createRng } from './prng.js'
import { toGenitiveName } from './declension.js'

/**
 * Generates a consistent "student handwriting" profile strictly within the
 * 11-4 curriculum (Polyakov slides 1-109).
 *
 * FORBIDDEN (never generated):
 * - <!DOCTYPE ...>
 * - <meta charset=...> (except original meta in baikal.htm)
 * - inline <style>
 * - target="_blank", HTML5 semantic tags, ES6 let/const/=>, CSS3 flex/grid/border-radius
 */
export function createProfile(seed, student = {}) {
  const rng = createRng(seed)

  const tagCaseMode = rng.pick(['lower', 'lower', 'mixed', 'upper'])
  const indent = rng.pick(['', '', '  ', '    ', '\t'])
  const eol = rng.chance(0.75) ? '\r\n' : '\n'
  const quote = rng.chance(0.8) ? '"' : "'"
  const brRaw = rng.pick(['<br>', '<br>', '<br />', '<br/>'])
  const blankLineGap = rng.chance(0.6)

  // Typography entity styles strictly from Slide 18 & Slide 95
  const dashStyle = rng.pick(['&mdash;', '&mdash;', '&#151;', '—'])
  const guillemetStyle = rng.pick(['entities', 'entities', 'chars'])
  const copyStyle = rng.pick(['&copy;', '©'])
  const sectStyle = rng.pick(['&sect;', '§'])

  // CSS formatting style (всегда многострочные блоки, без записи в одну строку)
  const css = {
    oneLine: false,
    indent: rng.pick(['  ', '    ', '\t', '']),
    spaceBeforeBrace: rng.chance(0.8),
    spaceAfterColon: rng.chance(0.78),
    trailingSemicolon: true,
    zeroUnit: rng.chance(0.55) ? '0' : '0px',
    hexCase: rng.chance(0.55) ? 'upper' : 'lower',
    shortHex: rng.chance(0.45),
    quoteUrl: rng.pick(['none', 'none', 'double', 'single']),
  }

  // JS formatting style (strictly ES3/ES5 from Slides 94-101)
  const js = {
    braceNewLine: rng.chance(0.55), // Polyakov slides put { on new line
    spaceInParens: rng.chance(0.4), // if ( elem ) vs if (elem)
    quote: rng.chance(0.75) ? '"' : "'",
    indent: rng.pick(['  ', '    ', '\t']),
  }

  // Привычки набора текста (безобидные «человеческие» мелочи у каждого свои)
  const nb = '&nbsp;'
  const mathSpace = rng.chance(0.55)
  const slipLevel = rng.pick([0, 1, 1, 2, 2, 3])
  const slip = {
    level: slipLevel,
    trail: [0, 0.03, 0.07, 0.12][slipLevel],
    blank: [0, 0.03, 0.06, 0.1][slipLevel],
    indent: [0, 0.03, 0.06, 0.1][slipLevel],
    dbl: [0, 0.006, 0.014, 0.025][slipLevel],
  }

  function fileRef(name) {
    return name
  }

  // Лишние пробелы в тексте между тегами (в браузере схлопываются)
  function doubleSpaces(line) {
    return line
      .split(/(<[^>]*>)/)
      .map((part) => {
        if (part.startsWith('<')) return part
        return part.replace(/(\S) (?=\S)/g, (m, ch) =>
          rng.chance(slip.dbl) ? ch + '  ' : m
        )
      })
      .join('')
  }

  // Безобидные «опечатки»: хвостовые пробелы, пустые строки, сбитый отступ,
  // двойные пробелы в тексте. Код остаётся рабочим и соответствует методичке.
  function slipFile(file) {
    if (!slip.level) return file
    const ext = file.filename.split('.').pop().toLowerCase()
    const isHtml = ext === 'htm' || ext === 'html'
    const isCss = ext === 'css'
    const lines = file.content.split(/\r?\n/)
    const out = []
    let inPre = false
    let inCssBlock = false
    for (let i = 0; i < lines.length; i++) {
      let line = lines[i]
      const lower = line.toLowerCase()
      const wasPre = inPre
      if (lower.includes('<pre')) inPre = true
      const guarded = inPre || wasPre
      if (lower.includes('</pre>')) inPre = false
      if (isCss && line.includes('{')) inCssBlock = true
      if (isCss && line.includes('}')) inCssBlock = false

      if (!guarded && i > 0 && line.trim() !== '') {
        if (isHtml) line = doubleSpaces(line)
        if (rng.chance(slip.trail)) line += rng.pick([' ', ' ', '  ', '\t'])
        if (/^\s/.test(line) && rng.chance(slip.indent)) {
          line = rng.chance(0.5) ? line.slice(1) : line[0] + line
        }
      }
      out.push(line)
      if (!guarded && !inCssBlock && i > 0 && i < lines.length - 2 && rng.chance(slip.blank)) {
        out.push('')
      }
    }
    return { ...file, content: out.join(eol) }
  }

  const studentName = (student.name || '').trim()
  const studentNameGenitive =
    (student.nameGenitive || '').trim() || toGenitiveName(studentName)
  const studentClass = (student.className || '11А').trim() || '11А'

  function fmtTagName(name) {
    if (tagCaseMode === 'upper') return name.toUpperCase()
    if (tagCaseMode === 'mixed') {
      // Just like original Polyakov starters: <HTML>, <BODY>, lower inside
      if (['html', 'head', 'body', 'title'].includes(name.toLowerCase())) {
        return name.toUpperCase()
      }
      return name.toLowerCase()
    }
    return name.toLowerCase()
  }

  function fmtAttrs(attrs = []) {
    if (!attrs || attrs.length === 0) return ''
    const parts = []
    for (const [k, v] of attrs) {
      if (v === undefined || v === null) continue
      const key = tagCaseMode === 'upper' && rng.chance(0.4) ? k.toUpperCase() : k
      const strVal = String(v)
      // If value contains single quote, always use double quote; if double quote, use single
      let q = quote
      if (strVal.includes('"') && !strVal.includes("'")) q = "'"
      else if (strVal.includes("'") && !strVal.includes('"')) q = '"'
      parts.push(`${key}=${q}${strVal}${q}`)
    }
    return parts.length ? ' ' + parts.join(' ') : ''
  }

  function open(name, attrs = []) {
    return `<${fmtTagName(name)}${fmtAttrs(attrs)}>`
  }

  function close(name) {
    return `</${fmtTagName(name)}>`
  }

  function el(name, inner, attrs = []) {
    return `${open(name, attrs)}${inner}${close(name)}`
  }

  function br() {
    if (tagCaseMode === 'upper' && brRaw === '<br>') return '<BR>'
    return brRaw
  }

  function dash() {
    return dashStyle
  }

  function q(text) {
    if (guillemetStyle === 'entities') {
      return `&laquo;${text}&raquo;`
    }
    return `«${text}»`
  }

  function copy() {
    return copyStyle
  }

  function sect() {
    return sectStyle
  }

  function makeTitle(baseTitle, { includeAuthor = true } = {}) {
    if (!includeAuthor || !studentNameGenitive) return baseTitle
    // Строго по формулировке в заданиях Полякова:
    // «укажите там название документа и фамилию автора, например:
    //  Собаки: работа Василия Пупкина»
    return `${baseTitle}: работа ${studentNameGenitive}`
  }

  function formatHex(hex6) {
    let h = hex6.startsWith('#') ? hex6.slice(1) : hex6
    if (
      css.shortHex &&
      h.length === 6 &&
      h[0].toLowerCase() === h[1].toLowerCase() &&
      h[2].toLowerCase() === h[3].toLowerCase() &&
      h[4].toLowerCase() === h[5].toLowerCase()
    ) {
      h = h[0] + h[2] + h[4]
    }
    h = css.hexCase === 'upper' ? h.toUpperCase() : h.toLowerCase()
    return `#${h}`
  }

  function formatUrl(path) {
    if (css.quoteUrl === 'double') return `url("${path}")`
    if (css.quoteUrl === 'single') return `url('${path}')`
    return `url(${path})`
  }

  function z() {
    return css.zeroUnit
  }

  function formatCssRule(selector, props, shuffleProps = true) {
    const list = shuffleProps ? rng.shuffle(props) : props.slice()
    const colon = css.spaceAfterColon ? ': ' : ':'
    const brace = css.spaceBeforeBrace ? ' {' : '{'

    if (css.oneLine && list.length <= 4) {
      const body = list
        .map(([k, v], idx) => {
          const semi = idx === list.length - 1 && !css.trailingSemicolon ? '' : ';'
          return `${k}${colon}${v}${semi}`
        })
        .join(' ')
      return `${selector}${brace} ${body} }`
    }

    const lines = [`${selector}${brace}`]
    list.forEach(([k, v], idx) => {
      const semi = idx === list.length - 1 && !css.trailingSemicolon ? '' : ';'
      lines.push(`${css.indent}${k}${colon}${v}${semi}`)
    })
    lines.push('}')
    return lines.join(eol)
  }

  function formatCssSheet(groups) {
    // groups is an array of arrays of rule strings; rules inside each group can be shuffled safely
    const rendered = []
    for (const group of groups) {
      const ordered = rng.shuffle(group)
      for (const rule of ordered) {
        rendered.push(rule)
      }
    }
    const sep = blankLineGap ? eol + eol : eol
    return rendered.join(sep) + eol
  }

  function indentLines(lines, level = 1) {
    const pad = indent.repeat(level)
    return lines.map((line) => (line === '' ? '' : pad + line))
  }

  function wrapHtml({
    title,
    cssFiles = [],
    jsFiles = [],
    metaUtf8 = false,
    bodyLines = [],
    bodyAttrs = [],
  }) {
    const headItems = []
    if (title) {
      headItems.push(el('title', title))
    }
    if (metaUtf8) {
      // ONLY allowed for baikal.htm where original file already contains this exact tag
      headItems.push(
        `<meta http-equiv="Content-Type" content="text/html; charset=utf-8">`
      )
    }
    for (const href of cssFiles) {
      headItems.push(
        open('link', [
          ['rel', 'stylesheet'],
          ['href', fileRef(href)],
        ])
      )
    }
    for (const src of jsFiles) {
      headItems.push(el('script', '', [['src', fileRef(src)]]))
    }

    // Slightly shuffle head tag order (keeping meta near top if present)
    let orderedHead = headItems
    if (!metaUtf8 && headItems.length > 1) {
      orderedHead = rng.shuffle(headItems)
    }

    const gap = blankLineGap ? [''] : []
    const doc = [
      open('html'),
      open('head'),
      ...indentLines(orderedHead, 1),
      close('head'),
      ...gap,
      open('body', bodyAttrs),
      ...indentLines(bodyLines, 1),
      close('body'),
      close('html'),
    ]

    return doc.join(eol) + eol
  }

  function wrapText(text, maxLen = 78) {
    // Naturally wraps long paragraphs to simulate typing in Notepad / Notepad++
    // Keeps HTML tags intact so attributes (e.g. onClick="...") are never split across lines
    const mode = rng.pick(['single', 'wrap75', 'wrap90'])
    if (mode === 'single') return text
    const limit = mode === 'wrap75' ? 74 : maxLen + 14
    const tokens = []
    for (const part of text.split(/(<[^>]+>)/)) {
      if (!part) continue
      if (part.startsWith('<')) {
        if (tokens.length && !tokens[tokens.length - 1].endsWith(' ')) {
          tokens[tokens.length - 1] += part
        } else {
          tokens.push(part)
        }
      } else {
        const words = part.split(' ')
        for (let i = 0; i < words.length; i++) {
          const w = words[i]
          if (i === 0 && tokens.length && !part.startsWith(' ')) {
            tokens[tokens.length - 1] += w
          } else if (w !== '') {
            tokens.push(w)
          }
        }
      }
    }
    const lines = []
    let cur = ''
    for (const w of tokens) {
      if (!cur) {
        cur = w
      } else if (cur.length + 1 + w.length <= limit) {
        cur += ' ' + w
      } else {
        lines.push(cur)
        cur = w
      }
    }
    if (cur) lines.push(cur)
    return lines.join(eol)
  }

  return {
    rng,
    seed,
    studentName,
    studentNameGenitive,
    studentClass,
    indent,
    eol,
    nb,
    mathSpace,
    slip,
    slipFile,
    quote,
    tagCaseMode,
    blankLineGap,
    css,
    js,
    open,
    close,
    el,
    br,
    dash,
    q,
    copy,
    sect,
    makeTitle,
    formatHex,
    formatUrl,
    z,
    formatCssRule,
    formatCssSheet,
    indentLines,
    wrapHtml,
    wrapText,
    gap() {
      return blankLineGap ? '' : null
    },
  }
}
