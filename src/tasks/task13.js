// ПР 13: Использование XML (europe.xml, europe.xsl, europe.css, europe2.xml, europe2.xsl)
// Кодировка: UTF-8. Финальное состояние основной части (п. 1-22)

import { generateGrayHex } from '../engine/colors.js'

const COUNTRIES = [
  ['Греция', 'Афины', '11', '132'],
  ['Италия', 'Рим', '57', '301'],
  ['Испания', 'Мадрид', '39', '504'],
  ['Португалия', 'Лиссабон', '11', '92'],
  ['Болгария', 'София', '9', '111'],
  ['Великобритания', 'Лондон', '58', '244'],
  ['Франция', 'Париж', '58', '547'],
  ['Германия', 'Бонн', '84', '357'],
  ['Нидерланды', 'Амстердам', '15', '42'],
  ['Бельгия', 'Брюссель', '10', '30'],
  ['Швейцария', 'Берн', '7', '41'],
  ['Австрия', 'Вена', '8', '84'],
  ['Чехия', 'Прага', '10', '79'],
  ['Словакия', 'Братислава', '5', '49'],
  ['Венгрия', 'Будапешт', '9', '93'],
  ['Румыния', 'Бухарест', '22', '238'],
  ['Польша', 'Варшава', '38', '314'],
  ['Дания', 'Копенгаген', '5', '43'],
  ['Финляндия', 'Хельсинки', '5', '338'],
  ['Швеция', 'Стокгольм', '9', '450'],
  ['Норвегия', 'Осло', '4', '387'],
  ['Исландия', 'Рейкьявик', '0.3', '103'],
  ['Беларусь', 'Минск', '10', '207'],
  ['Украина', 'Киев', '51', '604'],
]

export const task13 = {
  id: 'task-13',
  number: '13',
  title: 'Использование XML и XSL',
  subtitle: 'База данных стран Европы: выборка, сортировка, зебра и атрибуты',
  folderHint: 'Папка XML (заменяет исходные europe.xml / .xsl / .css)',
  expectedFiles: [
    'europe.xml',
    'europe.xsl',
    'europe.css',
    'europe2.xml',
    'europe2.xsl',
  ],
  generate(profile) {
    const {
      rng,
      formatHex,
      formatCssRule,
      formatCssSheet,
      eol,
    } = profile

    const ind = rng.pick(['  ', '    '])
    const xpathPrefix = rng.chance(0.65) ? '//Страна' : 'СтраныЕвропы/Страна'
    const gtOp = rng.chance(0.55) ? '&gt;' : '>'
    const zebraColor = formatHex('#E6E6FF')
    const piQuote = rng.chance(0.5) ? "'" : '"'

    // 1. europe.xml (элементы + подключённый europe.xsl)
    const europeXmlLines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      `<?xml-stylesheet type=${piQuote}text/xsl${piQuote} href=${piQuote}europe.xsl${piQuote}?>`,
      '<СтраныЕвропы>',
    ]
    for (const [name, cap, pop, area] of COUNTRIES) {
      europeXmlLines.push(
        '<Страна>',
        `<Название>${name}</Название>`,
        `<Столица>${cap}</Столица>`,
        `<Население>${pop}</Население>`,
        `<Площадь>${area}</Площадь>`,
        '</Страна>'
      )
    }
    europeXmlLines.push('</СтраныЕвропы>')
    const europeXml = europeXmlLines.join(eol) + eol

    // 2. europe2.xml (атрибуты + подключённый europe2.xsl)
    const europe2XmlLines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      `<?xml-stylesheet type=${piQuote}text/xsl${piQuote} href=${piQuote}europe2.xsl${piQuote}?>`,
      '<СтраныЕвропы>',
    ]
    for (const [name, cap, pop, area] of COUNTRIES) {
      europe2XmlLines.push(
        `<Страна Название="${name}" Столица="${cap}" Население="${pop}" Площадь="${area}" />`
      )
    }
    europe2XmlLines.push('</СтраныЕвропы>')
    const europe2Xml = europe2XmlLines.join(eol) + eol

    // 3 & 5. XSL builder (both element-based and attribute-based '@')
    const buildXsl = (prefix) => {
      const f = (field) => `${prefix}${field}`
      const cond = `${f('Население')} &lt; 20 or ${f('Площадь')} ${gtOp} 100`
      const lines = [
        '<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">',
        `${ind}<xsl:output method="html" encoding="UTF-8"/>`,
        `${ind}<xsl:template match="/">`,
        '<html>',
        '<head>',
        `${ind}<link rel="stylesheet" href="europe.css" type="text/css"/>`,
        '</head>',
        '<body>',
        `${ind}<table border="1">`,
        `${ind}${ind}<tr>`,
        `${ind}${ind}${ind}<th>Страна</th>`,
        `${ind}${ind}${ind}<th>Столица</th>`,
        `${ind}${ind}${ind}<th>Население</th>`,
        `${ind}${ind}${ind}<th>Площадь</th>`,
        `${ind}${ind}</tr>`,
        `${ind}<xsl:for-each select="${xpathPrefix}[${cond}]">`,
        `${ind}${ind}<xsl:sort order="ascending" select="${f('Площадь')}" data-type="number"/>`,
        `${ind}${ind}<tr>`,
        `${ind}${ind}${ind}<xsl:if test="position() mod 2 = 0">`,
        `${ind}${ind}${ind}${ind}<xsl:attribute name="bgcolor">${zebraColor}</xsl:attribute>`,
        `${ind}${ind}${ind}</xsl:if>`,
        `${ind}${ind}${ind}<td><xsl:value-of select="${f('Название')}"/></td>`,
        `${ind}${ind}${ind}<td><xsl:value-of select="${f('Столица')}"/></td>`,
        `${ind}${ind}${ind}<td class="number"><xsl:value-of select="${f('Население')}"/></td>`,
        `${ind}${ind}${ind}<td class="number"><xsl:value-of select="${f('Площадь')}"/></td>`,
        `${ind}${ind}</tr>`,
        `${ind}</xsl:for-each>`,
        `${ind}</table>`,
        '</body>',
        '</html>',
        `${ind}</xsl:template>`,
        '</xsl:stylesheet>',
      ]
      return lines.join(eol) + eol
    }

    const europeXsl = buildXsl('')
    const europe2Xsl = buildXsl('@')

    // 4. europe.css (п. 17-19) — уникальный оттенок серого для каждого ученика
    const grayRaw = generateGrayHex(rng)
    const grayBg = formatHex(grayRaw)

    const padProps = rng.chance(0.65)
      ? [['padding', '2px 5px']]
      : [
          ['padding-top', '2px'],
          ['padding-bottom', '2px'],
          ['padding-left', '5px'],
          ['padding-right', '5px'],
        ]

    const thRule = formatCssRule('th', [
      ['background', grayBg],
      ...padProps,
    ])
    const tdRule = formatCssRule('td', padProps)
    const numSel = rng.chance(0.55) ? 'td.number' : '.number'
    const numRule = formatCssRule(numSel, [['text-align', 'right']])

    const europeCss = formatCssSheet([[thRule, tdRule, numRule]])

    return [
      {
        filename: 'europe.xml',
        encoding: 'utf-8',
        content: europeXml,
      },
      {
        filename: 'europe.xsl',
        encoding: 'utf-8',
        content: europeXsl,
      },
      {
        filename: 'europe.css',
        encoding: 'utf-8',
        content: europeCss,
        swatches: [grayRaw, '#E6E6FF'],
      },
      {
        filename: 'europe2.xml',
        encoding: 'utf-8',
        content: europe2Xml,
      },
      {
        filename: 'europe2.xsl',
        encoding: 'utf-8',
        content: europe2Xsl,
      },
    ]
  },
}
