// ПР 10: Табличная вёрстка (table.htm + CSS)
// Обязательные классы: .sport, .left, .header, .picture, .note, .ad (сл. 66-78)

const CAESAR_URLS = [
  'https://www.russianfood.com/recipes/bytype/?fid=753',
  'https://eda.ru/recepty/salaty/salat-cezar-tradicionnij-25585',
  'https://1000.menu/catalog/salat-cezar',
  'https://www.povarenok.ru/recipes/dishes/salads/caesar/',
  'https://povar.ru/list/salat_cezar/',
  'https://www.gastronom.ru/recipe/group/2441/salat-cezar',
  'https://food.ru/recipes/salat-cezar',
  'https://gotovim-doma.ru/recipe/38-salat-tsezar-s-kuritsey',
  'https://www.iamcook.ru/theme/caesar-salad',
  'https://menunedeli.ru/recipe/salat-cezar-klassicheskij/',
]

export const task10 = {
  id: 'task-10',
  number: '10',
  title: 'Табличная вёрстка',
  subtitle: 'Таблица результатов, гербарий и макет с Юлием Цезарем',
  folderHint: 'Папка TABLE (рядом с подпапкой images)',
  expectedFiles: ['table.htm', 'table.css'],
  generate(profile) {
    const {
      rng,
      el,
      open,
      close,
      br,
      q,
      makeTitle,
      wrapHtml,
      wrapText,
      formatHex,
      formatUrl,
      formatCssRule,
      formatCssSheet,
      indentLines,
      gap,
    } = profile

    const cssFileName = rng.pick(['table.css', 'style.css', 'mystyle.css'])
    const caesarUrl = rng.pick(CAESAR_URLS)
    const compactRows = rng.chance(0.45)

    const makeRow = (cells, rowAttrs = []) => {
      if (compactRows) {
        return el('tr', cells.join(''), rowAttrs)
      }
      return [
        open('tr', rowAttrs),
        ...indentLines(cells, 1),
        close('tr'),
      ].join(profile.eol)
    }

    const sportTable = [
      open('table', [
        ['border', '1'],
        ['class', 'sport'],
        ['align', 'center'],
      ]),
      ...indentLines(
        [
          makeRow([
            el('th', 'Команда', [['rowspan', '2']]),
            el('th', 'Баллы', [['colspan', '4']]),
            el('th', 'Место', [['rowspan', '2']]),
          ]),
          makeRow([
            el('th', 'I тур'),
            el('th', 'II тур'),
            el('th', 'III тур'),
            el('th', 'Итог'),
          ]),
          makeRow([
            el('td', q('Ротор'), [['class', 'left']]),
            el('td', '10'),
            el('td', '15'),
            el('td', '8'),
            el('td', '33'),
            el('th', 'I'),
          ]),
          makeRow([
            el('td', q('Статор'), [['class', 'left']]),
            el('td', '12'),
            el('td', '15'),
            el('td', '3'),
            el('td', '30'),
            el('th', 'II'),
          ]),
          makeRow([
            el('td', q('Мотор'), [['class', 'left']]),
            el('td', '15'),
            el('td', '10'),
            el('td', '3'),
            el('td', '28'),
            el('th', 'III'),
          ]),
        ],
        1
      ),
      close('table'),
    ].join(profile.eol)

    const herbariumTable = [
      open('table', [['align', 'center']]),
      ...indentLines(
        [
          makeRow([
            el('td', 'Гербарий Васисуалия Лоханкина', [
              ['colspan', '3'],
              ['class', 'header'],
            ]),
          ]),
          makeRow([
            el('td', open('img', [['src', 'images/orchidea.gif'], ['alt', 'Орхидея']]), [
              ['class', 'picture'],
            ]),
            el('td', open('img', [['src', 'images/anuta.gif'], ['alt', 'Анютины глазки']]), [
              ['class', 'picture'],
            ]),
            el('td', open('img', [['src', 'images/rose.gif'], ['alt', 'Роза']]), [
              ['class', 'picture'],
            ]),
          ]),
          makeRow([
            el('td', 'Орхидея', [['class', 'note']]),
            el('td', 'Анютины глазки', [['class', 'note']]),
            el('td', 'Роза', [['class', 'note']]),
          ]),
        ],
        1
      ),
      close('table'),
    ].join(profile.eol)

    const caesarText = wrapText(
      `В 44&nbsp;г. до н.&nbsp;э. Юлий Цезарь, достигнув высшей власти и осыпанный всеми титулами и почестями, которые могла дать республика, провозглашает себя пожизненным диктатором. Сторонники республики убивают Цезаря. Но римляне не поддержали убийц Цезаря, несмотря на все их благородные намерения. Вспыхнула гражданская война, в результате которой Римская республика пала, и Рим стал империей. Цезарь был кумиром для многих политиков будущего, и его слова ${q(el('em', 'Veni. Vedi. Vici'))} (лат. ${q(el('em', 'Пришел. Увидел. Победил'))}) стали девизом для многих.`
    )

    const adCellInner = `${open('img', [['src', 'images/salad.jpg'], ['alt', 'Салат Цезарь']])}${br()}${el('a', `Рецепт салата ${q('Цезарь')}`, [['href', caesarUrl]])}`

    const layoutTable = [
      open('table', [['cellspacing', '10']]),
      ...indentLines(
        [
          makeRow([
            el('td', ''),
            el('td', el('h3', 'Юлий Цезарь')),
            el('td', ''),
          ]),
          makeRow([
            el('td', open('img', [['src', 'images/ceasar.jpg'], ['alt', 'Юлий Цезарь']]), [
              ['valign', 'top'],
            ]),
            el('td', caesarText, [['valign', 'top']]),
            el('td', adCellInner, [
              ['class', 'ad'],
              ['valign', 'top'],
            ]),
          ]),
        ],
        1
      ),
      close('table'),
    ].join(profile.eol)

    const bodyLines = [
      el('h1', 'Данные в таблицах'),
      sportTable,
      gap(),
      herbariumTable,
      gap(),
      el('h2', 'Табличная вёрстка'),
      layoutTable,
    ].filter((x) => x !== null)

    const htmlContent = wrapHtml({
      title: makeTitle('Таблицы'),
      cssFiles: [cssFileName],
      bodyLines,
    })

    // CSS строго по пунктам 3-10 задания
    const tableMargin = rng.chance(0.55)
      ? [
          ['margin-top', '10px'],
          ['margin-bottom', '10px'],
        ]
      : [['margin', '10px auto']]
    const tableRule = formatCssRule('table', tableMargin)

    const cellPad = rng.chance(0.65)
      ? [['padding', '2px 5px']]
      : [
          ['padding-top', '2px'],
          ['padding-bottom', '2px'],
          ['padding-left', '5px'],
          ['padding-right', '5px'],
        ]

    const sportTdRule = formatCssRule('table.sport td', [
      ['text-align', 'center'],
      ...cellPad,
    ])
    const sportThRule = formatCssRule('table.sport th', cellPad)
    const sportLeftRule = formatCssRule('table.sport td.left', [
      ['text-align', 'left'],
    ])

    const whiteColor = rng.chance(0.6) ? 'white' : formatHex('#FFFFFF')
    const headerSel = rng.chance(0.55) ? 'td.header' : '.header'
    const headerRule = formatCssRule(headerSel, [
      ['background', formatUrl('images/back.jpg')],
      ['color', whiteColor],
      ['font-family', 'sans-serif'],
      ['font-weight', 'bold'],
      ['text-align', 'center'],
      ['padding', rng.pick(['3px', '4px', '5px'])],
    ])

    const picSel = rng.chance(0.55) ? 'td.picture' : '.picture'
    const picRule = formatCssRule(picSel, [
      ['text-align', 'center'],
      ['background', formatUrl('images/paper.jpg')],
      ['padding', '10px'],
      ['width', '120px'],
    ])

    const notePad = rng.chance(0.65)
      ? [['padding', '5px 10px']]
      : [
          ['padding-top', '5px'],
          ['padding-bottom', '5px'],
          ['padding-left', '10px'],
          ['padding-right', '10px'],
        ]
    const noteSel = rng.chance(0.55) ? 'td.note' : '.note'
    const noteRule = formatCssRule(noteSel, [
      ['font-family', 'Arial, Helvetica, sans-serif'],
      ['color', formatHex('#800000')],
      ['text-align', 'center'],
      ...notePad,
    ])

    const adSel = rng.chance(0.55) ? 'td.ad' : '.ad'
    const adRule = formatCssRule(adSel, [
      ['border', `1px solid ${formatHex('#CCCCCC')}`],
      ['background', 'rgb(230,230,255)'],
      ['text-align', 'center'],
      ['padding', rng.pick(['8px', '10px'])],
    ])

    const cssContent = formatCssSheet([
      [tableRule],
      [sportTdRule, sportThRule],
      [sportLeftRule],
      [headerRule, picRule, noteRule, adRule],
    ])

    return [
      {
        filename: 'table.htm',
        encoding: 'cp1251',
        content: htmlContent,
      },
      {
        filename: cssFileName,
        encoding: 'cp1251',
        content: cssContent,
      },
    ]
  },
}
