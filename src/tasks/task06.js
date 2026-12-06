// ПР 6: Использование CSS. Часть 1 (text.htm + mystyle.css)
// Обязательные классы: .formula (p и span) и .definition (только p) (сл. 35-45)
// Уникальная процедурная цветовая палитра для каждого ученика (HSL -> HEX)

import { buildTextHtml } from './task05.js'
import { generateLightTheme } from '../engine/colors.js'

export const task06 = {
  id: 'task-06',
  number: '6',
  title: 'Использование CSS. Часть 1',
  subtitle: 'Стилизация text.htm с внешним файлом mystyle.css',
  folderHint: 'Корень папки (оба файла положить вместе)',
  expectedFiles: ['text.htm', 'mystyle.css'],
  generate(profile) {
    const { rng, formatHex, formatCssRule, formatCssSheet } = profile
    const theme = generateLightTheme(rng)

    const h2Pad = rng.pick(['5px', '5px', '6px', '4px'])
    const defPad = rng.pick(['10px', '10px', '11px', '9px'])
    const h2TextColor =
      theme.h2Text === '#FFFFFF' && rng.chance(0.45)
        ? 'white'
        : formatHex(theme.h2Text)

    const bodyRule = formatCssRule('body', [
      ['background', formatHex(theme.bg)],
      ['color', formatHex(theme.text)],
    ])

    const h1Rule = formatCssRule('h1', [['color', formatHex(theme.h1)]])

    const h2Rule = formatCssRule('h2', [
      ['background', formatHex(theme.h2Bg)],
      ['color', h2TextColor],
      ['padding', h2Pad],
    ])

    const formulaRule = formatCssRule('.formula', [
      ['text-align', 'center'],
      ['font-weight', 'bold'],
      ['font-style', 'italic'],
    ])

    const defRule = formatCssRule('p.definition', [
      ['border', `1px solid ${formatHex(theme.border)}`],
      ['padding', defPad],
    ])

    const cssContent = formatCssSheet([
      [bodyRule, h1Rule, h2Rule],
      [formulaRule, defRule],
    ])

    return [
      {
        filename: 'text.htm',
        encoding: 'cp1251',
        content: buildTextHtml(profile, { withCss: true }),
      },
      {
        filename: 'mystyle.css',
        encoding: 'cp1251',
        content: cssContent,
        swatches: [theme.bg, theme.text, theme.h1, theme.h2Bg, theme.border],
      },
    ]
  },
}
