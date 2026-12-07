// ПР 7 (№ 28-2): Использование CSS. Часть 2 (cats.htm + внешний CSS)
// Строгие требования: #FFEEEE, Georgia/serif, Arial/Helvetica/sans-serif, cat.png,
// #800000, .latin, p text-indent 30px, .author, .quote (#FEFEE2, 50%, dotted black), a:hover red

const AUTHOR_LINKS = {
  shaw: [
    'https://ru.wikipedia.org/wiki/%D0%A8%D0%BE%D1%83,_%D0%91%D0%B5%D1%80%D0%BD%D0%B0%D1%80%D0%B4',
    'https://www.culture.ru/persons/8983/dzhordzh-bernard-shou',
    'https://biographe.ru/znamenitosti/bernard-shou/',
    'https://24smi.org/celebrity/5098-dzhordzh-bernard-shou.html',
    'https://www.livelib.ru/author/2359-dzhordzh-bernard-shou',
    'https://obrazovaka.ru/alpha/s/shou-bernard-shaw-bernard',
    'https://www.britannica.com/biography/George-Bernard-Shaw',
  ],
  montaigne: [
    'https://ru.wikipedia.org/wiki/%D0%9C%D0%BE%D0%BD%D1%82%D0%B5%D0%BD%D1%8C,_%D0%9C%D0%B8%D1%88%D0%B5%D0%BB%D1%8C_%D0%B4%D0%B5',
    'https://24smi.org/celebrity/125812-mishel-de-monten.html',
    'https://www.britannica.com/biography/Michel-de-Montaigne',
    'https://biographe.ru/znamenitosti/mishel-de-monten/',
    'https://www.livelib.ru/author/12904-mishel-de-monten',
    'https://obrazovaka.ru/alpha/m/monten-mishel-montaigne-michel',
    'https://bigenc.ru/c/monten-mishel-de-7e4b64',
  ],
  churchill: [
    'https://ru.wikipedia.org/wiki/%D0%A7%D0%B5%D1%80%D1%87%D0%B8%D0%BB%D0%BB%D1%8C,_%D0%A3%D0%B8%D0%BD%D1%81%D1%82%D0%BE%D0%BD',
    'https://24smi.org/celebrity/4846-uinston-cherchill.html',
    'https://biographe.ru/politiki/uinston-cherchill/',
    'https://www.britannica.com/biography/Winston-Churchill',
    'https://histrf.ru/read/biographies/uinston-chierchill',
    'https://obrazovaka.ru/alpha/c/cherchill-uinston-churchill-winston',
    'https://www.livelib.ru/author/29889-uinston-cherchill',
  ],
  cervantes: [
    'https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D1%80%D0%B2%D0%B0%D0%BD%D1%82%D0%B5%D1%81,_%D0%9C%D0%B8%D0%B3%D0%B5%D0%BB%D1%8C_%D0%B4%D0%B5',
    'https://www.culture.ru/persons/9394/migel-de-servantes',
    'https://24smi.org/celebrity/109695-migel-de-servantes.html',
    'https://biographe.ru/znamenitosti/migel-de-servantes/',
    'https://www.livelib.ru/author/22819-migel-de-servantes',
    'https://obrazovaka.ru/alpha/s/servantes-migel-cervantes-miguel',
    'https://www.britannica.com/biography/Miguel-de-Cervantes',
  ],
}

export const task07 = {
  id: 'task-07',
  number: '7 (28-2)',
  title: 'Использование CSS. Часть 2',
  subtitle: 'Про кошек: шрифты, фоновый рисунок, цитаты и ссылки',
  folderHint: 'Папка CSS (рядом с подпапкой images/cat.png)',
  expectedFiles: ['cats.htm', 'cats.css'],
  generate(profile) {
    const {
      rng,
      el,
      dash,
      q,
      makeTitle,
      wrapHtml,
      wrapText,
      formatHex,
      formatUrl,
      z,
      formatCssRule,
      formatCssSheet,
      gap,
    } = profile

    const cssFileName = rng.pick(['cats.css', 'style.css', 'mystyle.css'])
    const d = dash()
    const nb = '&nbsp;'
    const lat = (txt) => el('span', txt, [['class', 'latin']])

    const authorP = (name, url) =>
      el(
        'p',
        `${el('a', name, [['href', url]])}:`,
        [['class', 'author']]
      )

    const quoteP = (txt) => el('p', txt, [['class', 'quote']])

    const bodyLines = [
      el('h1', 'Про кошек'),
      el('h2', 'Введение'),
      el(
        'p',
        wrapText(
          `Кошка${nb}${d} это домашнее животное, одно из наиболее популярных (наряду с собакой) ${q('животных-компаньонов')}.`
        )
      ),
      el(
        'p',
        wrapText(
          `С точки зрения современной биологической систематики домашняя кошка (${lat('Felis silvestris catus')}) является подвидом лесной кошки (${lat('Felis silvestris')}).`
        )
      ),
      el(
        'p',
        wrapText(
          `В настоящее время в мире насчитывается около 600 млн домашних кошек, выведено около 200 пород кошек, от длинношёрстных (персидская кошка) до лишённых шерсти (сфинксы), признанных и зарегистрированных различными фелинологическими организациями.`
        )
      ),
      el(
        'p',
        wrapText(
          `На протяжении 10 000 лет кошки ценятся человеком, в том числе, за способность охотиться на грызунов и других домашних вредителей.`
        )
      ),
      gap(),
      el('h2', `Происхождение слова ${q('кошка')}`),
      el(
        'p',
        wrapText(
          `В русском языке слово ${q('кошка')} означает либо представителя биологического подвида ${lat('Felis silvestris catus')} вообще, независимо от пола, либо самку этого подвида. Самца называют котом, а детёныша кошки${nb}${d} котёнок (множественное число: котята). Слово кошка в русском языке является уменьшительным от древне-русского слова ${q('котъка')}, которое в свою очередь происходит от существительного ${q('кот')}. Скорее всего является заимствованием из латинского ${lat('cattus')} (${q('дикая кошка')}).`
        )
      ),
      gap(),
      el('h2', 'Высказывания о кошках'),
      authorP('Бернард Шоу', rng.pick(AUTHOR_LINKS.shaw)),
      quoteP('Человек культурен настолько, насколько он способен понять кошку.'),
      authorP('Мишель Монтень', rng.pick(AUTHOR_LINKS.montaigne)),
      quoteP(
        'Когда мы с кошкой играем, еще вопрос, кто с кем играет: я с ней или она со мной.'
      ),
      authorP('Уинстон Черчилль', rng.pick(AUTHOR_LINKS.churchill)),
      quoteP(
        'Я люблю свиней. Собаки смотрят на нас снизу вверх. Кошки смотрят на нас сверху вниз. Свиньи обращаются с нами, как с равными.'
      ),
      authorP('Мигель Сервантес', rng.pick(AUTHOR_LINKS.cervantes)),
      quoteP('Затравленный и прижатый к стене кот превращается в тигра.'),
    ].filter((x) => x !== null)

    const htmlContent = wrapHtml({
      title: makeTitle('Про кошек', { includeAuthor: false }),
      cssFiles: [cssFileName],
      bodyLines,
    })

    // CSS строго по заданиям 2-11 (раздельные блоки без h1, h2)
    const bodyRule = formatCssRule('body', [
      ['background', formatHex('#FFEEEE')],
      ['font-family', 'Georgia, serif'],
    ])

    // Реальный размер CSS/images/cat.png — 121x111 px
    const h1VerticalProps = rng.chance(0.5)
      ? [['height', rng.pick(['111px', '112px', '115px'])]]
      : [
          ['padding-top', rng.pick(['32px', '35px', '40px'])],
          ['height', rng.pick(['80px', '82px', '85px'])],
        ]

    const h1Props = [
      ['font-family', 'Arial, Helvetica, sans-serif'],
      ['background', `${formatUrl('images/cat.png')} no-repeat`],
      ['padding-left', rng.pick(['130px', '135px', '140px'])],
      ...h1VerticalProps,
    ]
    const h1Rule = formatCssRule('h1', h1Props)

    const darkRed = formatHex('#800000')
    const h2Rule = formatCssRule('h2', [
      ['font-family', 'Arial, Helvetica, sans-serif'],
      ['color', darkRed],
    ])

    const latinSel = rng.chance(0.6) ? '.latin' : 'span.latin'
    const latinRule = formatCssRule(latinSel, [
      ['font-style', 'italic'],
      ['color', darkRed],
    ])

    const pRule = formatCssRule('p', [['text-indent', '30px']])

    const authorRule = formatCssRule('p.author', [
      ['font-style', 'italic'],
      ['text-indent', z()],
    ])

    const quoteMarginProps = rng.chance(0.6)
      ? [['margin', `${z()} 30px 10px 30px`]]
      : [
          ['margin-top', z()],
          ['margin-right', '30px'],
          ['margin-bottom', '10px'],
          ['margin-left', '30px'],
        ]

    const borderColor = rng.chance(0.55) ? 'black' : formatHex('#000000')
    const quoteRule = formatCssRule('p.quote', [
      ['background', formatHex('#FEFEE2')],
      ['text-indent', z()],
      ['width', '50%'],
      ...quoteMarginProps,
      ['border', `1px dotted ${borderColor}`],
      ['padding', '10px'],
    ])

    const hoverColor = rng.chance(0.65) ? 'red' : formatHex('#FF0000')
    const hoverRule = formatCssRule('p.author a:hover', [['color', hoverColor]])

    const cssContent = formatCssSheet([
      [bodyRule, h1Rule, h2Rule],
      [pRule],
      [latinRule, authorRule, quoteRule, hoverRule],
    ])

    return [
      {
        filename: 'cats.htm',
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
