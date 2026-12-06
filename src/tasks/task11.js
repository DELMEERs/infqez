// ПР 11: Блочная вёрстка (baikal.htm + baikal.css)
// Кодировка оригинала: UTF-8 + оригинальный <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
// Обязательные ID: #header, #pogoda, #photo, #content, #footer (сл. 80-83)

export const task11 = {
  id: 'task-11',
  number: '11',
  title: 'Блочная вёрстка',
  subtitle: 'Озеро Байкал: 3 колонки на div/float + подвал с ФИО',
  folderHint: 'Папка DIV (рядом с подпапкой images)',
  expectedFiles: ['baikal.htm', 'baikal.css'],
  generate(profile) {
    const {
      rng,
      el,
      open,
      close,
      dash,
      makeTitle,
      wrapHtml,
      wrapText,
      formatHex,
      formatUrl,
      z,
      formatCssRule,
      formatCssSheet,
      indentLines,
      gap,
      studentName,
      studentClass,
    } = profile

    const d = dash()
    const nb = '&nbsp;'
    const keepComments = rng.chance(0.75)

    const informerListvyanka = `<img src="https://info.weather.yandex.net/30813/3_white.ru.png?domain=ru" border="0" alt="Яндекс.Погода: Листвянка">`
    const informerKhuzhir = `<img src="https://info.weather.yandex.net/30629/3_white.ru.png?domain=ru" border="0" alt="Яндекс.Погода: Хужир">`

    const photos = ['baikal1.jpg', 'baikal2.jpg', 'baikal3.jpg', 'baikal4.jpg'].map(
      (name, idx) =>
        open('img', [
          ['src', `images/${name}`],
          ['alt', `Байкал ${idx + 1}`],
        ])
    )

    const paragraphs = [
      `Байкал${nb}${d} озеро в южной части Восточной Сибири, самое глубокое озеро на планете, крупнейшее в мире хранилище запаса пресной воды.`,
      `Озеро находится в своеобразной котловине, со всех сторон окружённой горными хребтами и сопками. Западное побережье${nb}${d} скалистое и обрывистое, рельеф восточного побережья более пологий, местами горы отступают от берега на десятки километров.`,
      `В байкальской воде очень мало растворённых и взвешенных минеральных веществ, ничтожно мало органических примесей, много кислорода.`,
      `Вода в озере настолько прозрачна, что отдельные камни и различные предметы бывают видны на глубине 40${nb}м. В это время байкальская вода бывает синего цвета. Летом же и осенью, когда в прогретой солнцем воде развивается масса растительных и животных организмов, прозрачность её снижается до 8&ndash;10${nb}м, и цвет становится сине-зелёным и зелёным.`,
      `Вода в Байкале холодная. Температура поверхностных слоёв даже летом не превышает +8...+9&deg;C, в отдельных заливах до +15&deg;C. Температура глубинных слоёв${nb}${d} около +4&deg;C.`,
      `Как правило, желающие посетить Байкал сначала отправляются в один из ближайших крупных городов: Иркутск, Улан-Удэ или Северобайкальск. Проезжая по Транссибирской магистрали между Иркутском и Улан-Удэ, можно часами любоваться видами озера, простирающегося прямо за окном поезда.`,
      `В 70${nb}км от Иркутска, на берегу Байкала возле истока Ангары расположен посёлок Листвянка${nb}${d} одно из самых популярных мест туризма на Байкале. Добраться сюда из Иркутска можно на автобусе или теплоходе всего за час с небольшим. Самые популярные маршруты проходят из Листвянки до Больших Котов, а также на полуострове Святой Нос.`,
      `Одним из красивейших уголков на Байкале считается Чивыркуйский залив, который богат живописными бухтами, загадочными островами, целебными источниками. Хороший вид на залив открывается с вершин Святого Носа, на который можно попасть из поселка Усть-Баргузин.`,
      `На различных участках вокруг озера проходит Большая Байкальская Тропа${nb}${d} система экологических троп и один из прекраснейших способов для туристов увидеть уникальную природу и насладиться захватывающими видами и панорамами Байкала.`,
    ]

    const wikiUrl = rng.pick([
      'https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D0%B9%D0%BA%D0%B0%D0%BB',
      'https://ru.wikipedia.org/wiki/Байкал',
    ])

    const wikiLine = el(
      'p',
      el(
        'em',
        `По материалам ${el('a', 'Википедии', [['href', wikiUrl]])}.`
      ),
      [['align', 'right']]
    )

    const authorDisplay = studentName || 'ученик'
    const footerVariants = [
      `Работу выполнил ${authorDisplay}, ${studentClass} класс`,
      `Выполнил ${authorDisplay}, ${studentClass} класс`,
      `Автор: ${authorDisplay}, ${studentClass} класс`,
    ]
    const footerText = rng.pick(footerVariants)

    const comment = (txt) => (keepComments ? `<!-- ${txt} -->` : null)

    const bodyLines = [
      comment('Блок с заголовком страницы'),
      open('div', [['id', 'header']]),
      ...indentLines([el('h1', 'Озеро Байкал')], 1),
      close('div'),
      gap(),
      comment('Блок с информерами погоды (левая колонка)'),
      open('div', [['id', 'pogoda']]),
      ...indentLines([informerListvyanka, informerKhuzhir], 1),
      close('div'),
      gap(),
      comment('Блок с фотографиями (правая колонка)'),
      open('div', [['id', 'photo']]),
      ...indentLines(photos, 1),
      close('div'),
      gap(),
      comment('Блок с содержанием страницы'),
      open('div', [['id', 'content']]),
      ...indentLines([...paragraphs.map((p) => el('p', wrapText(p))), wikiLine], 1),
      close('div'),
      gap(),
      comment('Подвал - самый нижний блок'),
      open('div', [['id', 'footer']]),
      ...indentLines([footerText], 1),
      close('div'),
    ].filter((x) => x !== null)

    const htmlContent = wrapHtml({
      title: makeTitle('Блочная вёрстка'),
      cssFiles: ['baikal.css'],
      metaUtf8: true, // Есть в оригинальном baikal.htm
      bodyLines,
    })

    // baikal.css строго по пунктам 3-14 задания
    const resetRule = formatCssRule('*', [
      ['margin', z()],
      ['padding', z()],
    ])

    const headerRule = formatCssRule('#header', [
      ['height', '80px'],
      ['background', `${formatUrl('images/header.jpg')} no-repeat`],
    ])

    const h1PadLeft = `${rng.int(155, 175)}px`
    const h1PadTop = `${rng.int(16, 22)}px`
    const headerH1Rule = formatCssRule('#header h1', [
      ['padding-left', h1PadLeft],
      ['padding-top', h1PadTop],
    ])

    const pRule = formatCssRule('p', [
      ['margin', '5px'],
      ['text-indent', '20px'],
    ])

    const pogodaRule = formatCssRule('#pogoda', [
      ['width', '140px'],
      ['margin-left', '10px'],
      ['float', 'left'],
    ])

    const photoRule = formatCssRule('#photo', [
      ['width', '220px'],
      ['margin-left', '10px'],
      ['float', 'right'],
    ])

    const contentRule = formatCssRule('#content', [
      ['margin-left', '140px'],
      ['margin-right', '220px'],
    ])

    const footerPad = rng.chance(0.55)
      ? [
          ['padding-top', '5px'],
          ['padding-bottom', '10px'],
        ]
      : [['padding', `5px ${z()} 10px ${z()}`]]

    const footerRule = formatCssRule('#footer', [
      ['background', formatHex('#CCCCCC')],
      ...footerPad,
      ['text-align', 'center'],
      ['clear', 'both'],
    ])

    const cssContent = formatCssSheet([
      [resetRule],
      [headerRule, headerH1Rule, pRule],
      [pogodaRule, photoRule, contentRule],
      [footerRule],
    ])

    return [
      {
        filename: 'baikal.htm',
        encoding: 'utf-8',
        content: htmlContent,
      },
      {
        filename: 'baikal.css',
        encoding: 'utf-8',
        content: cssContent,
      },
    ]
  },
}
