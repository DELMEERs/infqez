// ПР 8: Вставка рисунков в документ (img.htm + mystyle.css)
// Фон back.jpg — тёмно-фиолетовый/чёрный, поэтому текст и .name — уникальные светлые цвета!
// Обязательные требования: mystyle.css, background back.jpg, .name (bold+italic+цвет),
// картинки из images/ в шахматном порядке с обтеканием и подсказками, img { margin: 10px; }

import { generateDarkBgTheme } from '../engine/colors.js'

const ALT_TITLES = {
  shnitke: [
    'Альфред Шнитке',
    'Композитор Альфред Шнитке',
    'А. Шнитке',
  ],
  beatles: [
    'Группа Битлз',
    'Четвёрка Битлз',
    'The Beatles',
  ],
  queen: [
    'Группа Queen',
    'Рок-группа Queen',
    'Queen',
  ],
  vysot: [
    'Владимир Высоцкий',
    'В. Высоцкий',
    'Актёр и поэт Владимир Высоцкий',
  ],
}

export const task08 = {
  id: 'task-08',
  number: '8',
  title: 'Вставка рисунков в документ',
  subtitle: 'Музыка XX века: фон back.jpg, обтекание и класс .name',
  folderHint: 'Папка IMG (рядом с подпапкой images)',
  expectedFiles: ['img.htm', 'mystyle.css'],
  generate(profile) {
    const {
      rng,
      el,
      open,
      dash,
      q,
      makeTitle,
      wrapHtml,
      wrapText,
      formatHex,
      formatUrl,
      formatCssRule,
      formatCssSheet,
      gap,
    } = profile

    const d = dash()
    const nb = '&nbsp;'
    const pal = generateDarkBgTheme(rng)
    const nm = (txt) => el('span', txt, [['class', 'name']])

    // Шахматный порядок: начинать с left или right
    const startLeft = rng.chance(0.65)
    const aligns = startLeft
      ? ['left', 'right', 'left', 'right']
      : ['right', 'left', 'right', 'left']

    const makeImg = (file, key, align) => {
      const hint = rng.pick(ALT_TITLES[key])
      return open('img', [
        ['src', `images/${file}`],
        ['align', align],
        ['alt', hint],
        ['title', hint],
      ])
    }

    const imgShnitke = makeImg('shnitke.jpg', 'shnitke', aligns[0])
    const imgBeatles = makeImg('beatles.jpg', 'beatles', aligns[1])
    const imgQueen = makeImg('queen.jpg', 'queen', aligns[2])
    const imgVysot = makeImg('vysot.jpg', 'vysot', aligns[3])

    const p1 = wrapText(
      `XX${nb}век${nb}${d} время новаторства в классической музыке. Одним из известнейших композиторов был ${nm('Альфред Шнитке')} (р.${nb}1934). В концепционной музыке ${nm('Шнитке')} традиционный музыкальный язык сосуществует с многообразием современной композиционной техники.`
    )

    const p2 = wrapText(
      `В нашем веке появились многие новые направления в музыке, корни которых, тем не менее, уходят в глубь истории. Одним из самых значительных явлений стало появление четверки ${nm(q('Битлз'))}, которая определила не только музыкальные увлечения, но и стиль жизни целого поколения молодежи 60&ndash;70 годов. Главное в песнях ${nm(q('Битлз'))}${nb}${d} чудесные мелодии, которые музыканты называют ${q('evergreen')}${nb}${d} вечнозеленые. Лучшей мелодией 70-х годов стала песня ${nm(q('Yesterday'))} группы ${nm(q('Битлз'))}.`
    )

    const p3 = wrapText(
      `Открытием 80-х годов стала группа ${nm(q('Queen'))}. Ее песня ${nm(q('Show must go on'))} по сей день остается популярной и любимой. В отличие от песен многих современных групп, важное значение в песнях ${nm(q('Queen'))} играют тексты${nb}${d} философская попытка осмысления жизни и своей роли в ней.`
    )

    const p4 = wrapText(
      `В Советском Союзе в период ${q('оттепели')} возникло новое направление в поэзии и музыке${nb}${d} авторская песня. Его создали люди разных профессий${nb}${d} актеры, журналисты, физики, литераторы${nb}${d} которые сами писали стихи и музыку и сами исполняли свои песни. Одним из самых любимых и известных авторов был актер ${nm('Владимир Высоцкий')} (1938&ndash;1980). С 1964 года ${nm('Высоцкий')} работал в Московском театре драмы и комедии на Таганке. Он стал широко известен благодаря фильмам ${nm(q('Вертикаль'))} (1967), ${nm(q('Короткие встречи'))} (1968), телефильму ${nm(q('Место встречи изменить нельзя'))} (1979).`
    )

    const bodyLines = [
      el('h1', 'Музыка XX века'),
      gap(),
      el('h2', 'Классическая музыка'),
      el('p', imgShnitke + profile.eol + p1),
      gap(),
      el('h2', 'Новые направления'),
      el('p', imgBeatles + profile.eol + p2),
      el('p', imgQueen + profile.eol + p3),
      gap(),
      el('h2', 'Авторская песня'),
      el('p', imgVysot + profile.eol + p4),
    ].filter((x) => x !== null)

    const htmlContent = wrapHtml({
      title: makeTitle('Веб-страница с рисунками'),
      cssFiles: ['mystyle.css'],
      bodyLines,
    })

    const textColor =
      pal.text === '#FFFFFF' && rng.chance(0.5) ? 'white' : formatHex(pal.text)

    const bodyRule = formatCssRule('body', [
      ['background', `${formatUrl('images/back.jpg')} #111122`],
      ['color', textColor],
    ])

    const h1Rule = formatCssRule('h1', [
      ['color', formatHex(pal.h)],
    ])

    const h2Rule = formatCssRule('h2', [
      ['color', formatHex(pal.h)],
    ])

    const nameSel = rng.chance(0.6) ? '.name' : 'span.name'
    const nameRule = formatCssRule(nameSel, [
      ['font-weight', 'bold'],
      ['font-style', 'italic'],
      ['color', formatHex(pal.name)],
    ])

    const imgRule = formatCssRule('img', [['margin', '10px']])

    const cssContent = formatCssSheet([
      [bodyRule, h1Rule, h2Rule],
      [nameRule, imgRule],
    ])

    return [
      {
        filename: 'img.htm',
        encoding: 'cp1251',
        content: htmlContent,
      },
      {
        filename: 'mystyle.css',
        encoding: 'cp1251',
        content: cssContent,
        swatches: ['#151226', pal.text, pal.h, pal.name],
      },
    ]
  },
}
