// ПР 4: Гиперссылки (anchors.htm)
// Внешние ссылки, ссылка на архив, поисковые запросы Google/Яндекс, mailto (сл. 25-29)

const SONG_LINKS = {
  bremen: [
    'https://www.culture.ru/poems/44505/pesnya-druzei-iz-multfilma-bremenskie-muzykanty',
    'https://deti-online.com/pesni/iz-multfilmov/bremenskie-muzykanty/',
    'https://pesni.guru/text/%D0%B1%D1%80%D0%B5%D0%BC%D0%B5%D0%BD%D1%81%D0%BA%D0%B8%D0%B5-%D0%BC%D1%83%D0%B7%D1%8B%D0%BA%D0%B0%D0%BD%D1%82%D1%8B',
    'https://rustih.ru/yurij-entin-pesnya-druzej-nichego-na-svete-luchshe-netu/',
    'https://www.karaoke.ru/song/5867.htm',
    'https://mishka-knizhka.ru/pesni-dlya-detej/pesni-iz-multfilmov/bremenskie-muzykanty/',
    'https://pesenok.ru/2/Bremenskie-muzykanty/tekst-pesni-Pesnya-druzey',
    'https://text-pesni.com/bremenskie-muzykanty/',
    'https://nukadeti.ru/pesni/nichego-na-svete-luchshe-netu',
    'https://gl5.ru/b/bremenskie-muzykanty/bremenskie-muzykanty-pesnya-druzej.html',
    'https://skazki.rustih.ru/pesni-iz-multfilma-bremenskie-muzykanty/',
  ],
  treasure: [
    'https://deti-online.com/pesni/iz-multfilmov/ostrov-sokrovishch/',
    'https://text-pesni.com/ostrov-sokrovishh/',
    'https://pesni.guru/text/%D0%BE%D1%81%D1%82%D1%80%D0%BE%D0%B2-%D1%81%D0%BE%D0%BA%D1%80%D0%BE%D0%B2%D0%B8%D1%89',
    'https://www.karaoke.ru/artists/iz-m-f-ostrov-sokrovishh/',
    'https://ru.wikipedia.org/wiki/%D0%9E%D1%81%D1%82%D1%80%D0%BE%D0%B2_%D1%81%D0%BE%D0%BA%D1%80%D0%BE%D0%B2%D0%B8%D1%89_(%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC,_1988)',
    'https://mishka-knizhka.ru/pesni-dlya-detej/pesni-iz-multfilmov/ostrov-sokrovishh/',
    'https://pesenok.ru/15/Ostrov-sokrovishch/tekst-pesni-Shans',
    'https://nukadeti.ru/pesni/ostrov-sokrovishh',
    'https://amdm.ru/akkordi/pesni_iz_myltfilmov/ostrov_sokrovish/',
    'https://www.culture.ru/movies/452/ostrov-sokrovish',
    'https://lyricshare.net/ru/ostrov-sokrovishch/',
  ],
  prostokvashino: [
    'https://deti-online.com/pesni/iz-multfilmov/kaby-ne-bylo-zimy/',
    'https://rustih.ru/yurij-entin-kaby-ne-bylo-zimy/',
    'https://www.culture.ru/poems/44510/kaby-ne-bylo-zimy',
    'https://pesni.guru/text/%D0%B7%D0%B8%D0%BC%D0%B0-%D0%B2-%D0%BF%D1%80%D0%BE%D1%81%D1%82%D0%BE%D0%BA%D0%B2%D0%B0%D1%88%D0%B8%D0%BD%D0%BE',
    'https://www.karaoke.ru/song/5893.htm',
    'https://mishka-knizhka.ru/pesni-dlya-detej/pesni-iz-multfilmov/kaby-ne-bylo-zimy/',
    'https://nukadeti.ru/pesni/kaby-ne-bylo-zimy',
    'https://pesenok.ru/2/Zima-v-Prostokvashino/tekst-pesni-Kaby-ne-bylo-zimy',
    'https://text-pesni.com/kaby-ne-bylo-zimy/',
    'https://gl5.ru/p/pesni-iz-multfilmov/kaby-ne-bylo-zimy.html',
    'https://amdm.ru/akkordi/pesni_iz_myltfilmov/kaby_ne_bylo_zimy/',
  ],
}

const GOOGLE_URLS = [
  'https://www.google.ru/search?q=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8+%D0%B8%D0%B7+%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
  'https://www.google.com/search?q=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8+%D0%B8%D0%B7+%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
  'https://google.com/search?q=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8+%D0%B8%D0%B7+%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
  'https://www.google.ru/search?q=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8%20%D0%B8%D0%B7%20%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
  'https://www.google.com/search?q=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8%20%D0%B8%D0%B7%20%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
  'https://google.ru/search?q=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8+%D0%B8%D0%B7+%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
]

const YANDEX_URLS = [
  'https://yandex.ru/search/?text=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8+%D0%B8%D0%B7+%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
  'https://ya.ru/search/?text=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8+%D0%B8%D0%B7+%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
  'https://yandex.ru/search/?text=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8%20%D0%B8%D0%B7%20%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
  'https://ya.ru/search/?text=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8%20%D0%B8%D0%B7%20%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
  'https://www.yandex.ru/search/?text=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8%20%D0%B8%D0%B7%20%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
  'https://yandex.ru/yandsearch?text=%D0%BF%D0%B5%D1%81%D0%BD%D0%B8+%D0%B8%D0%B7+%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2',
]

export const task04 = {
  id: 'task-04',
  number: '4',
  title: 'Гиперссылки',
  subtitle: 'Песни из мультфильмов: ссылки, архив, поиск и mailto',
  folderHint: 'Корень папки (рядом с исходным anchors.htm)',
  expectedFiles: ['anchors.htm'],
  generate(profile) {
    const { rng, el, open, close, q, makeTitle, wrapHtml, wrapText, indentLines, gap } = profile

    const bremenUrl = rng.pick(SONG_LINKS.bremen)
    const treasureUrl = rng.pick(SONG_LINKS.treasure)
    const prostoUrl = rng.pick(SONG_LINKS.prostokvashino)
    const googleUrl = rng.pick(GOOGLE_URLS)
    const yandexUrl = rng.pick(YANDEX_URLS)
    const archiveUrl = 'http://kpolyakov.spb.ru/download/multsong.zip'

    const rastemWord = rng.chance(0.55) ? 'растём' : 'растем'
    const introSent1 = `Мы ${rastemWord} и взрослеем вместе с героями любимых мультфильмов, которые сражаются и побеждают, радуются и печалятся, а также поют песни.`
    const introSent2 = 'Слова и музыку этих песен можно найти в Интернете:'
    const introBlocks = rng.chance(0.45)
      ? [el('p', wrapText(introSent1)), el('p', introSent2)]
      : [el('p', wrapText(`${introSent1} ${introSent2}`))]

    const linkStyle = rng.pick(['whole', 'title', 'inner_quotes'])
    const makeSongLi = (title, url) => {
      if (linkStyle === 'whole') {
        return el(
          'li',
          el('a', `песни из мультфильма ${q(title)}`, [['href', url]])
        )
      }
      if (linkStyle === 'inner_quotes') {
        return el(
          'li',
          `песни из мультфильма ${q(el('a', title, [['href', url]]))}`
        )
      }
      return el(
        'li',
        `песни из мультфильма ${el('a', q(title), [['href', url]])}`
      )
    }

    const archivePhrases = [
      `Вот ещё один ${el('a', 'сборник песен', [['href', archiveUrl]])}.`,
      `${el('a', 'Вот ещё один сборник песен.', [['href', archiveUrl]])}`,
      `Вот ещё один ${el('a', 'сборник песен', [['href', archiveUrl]])} в архиве.`,
      `Скачать ещё один ${el('a', 'сборник песен', [['href', archiveUrl]])}.`,
      `Вот ещё один ${el('a', 'архив с песнями', [['href', archiveUrl]])}.`,
      `Также можно ${el('a', 'скачать сборник песен', [['href', archiveUrl]])}.`,
    ]

    const mailLink = el('a', 'profilbook@mail.ru', [
      ['href', 'mailto:profilbook@mail.ru'],
    ])

    const bodyLines = [
      el('h1', 'Песни из мультфильмов'),
      ...introBlocks,
      open('ul'),
      ...indentLines(
        [
          makeSongLi('Бременские музыканты', bremenUrl),
          makeSongLi('Остров сокровищ', treasureUrl),
          makeSongLi('Зима в Простоквашино', prostoUrl),
        ],
        1
      ),
      close('ul'),
      gap(),
      el(
        'p',
        `Тексты многих песен можно скачать из Интернета. ${rng.pick(archivePhrases)}`
      ),
      el(
        'p',
        `Для поиска других песен можно использовать поисковые системы, например: ${el('a', 'Google', [['href', googleUrl]])} или ${el('a', 'Яндекс', [['href', yandexUrl]])}.`
      ),
      el(
        'p',
        `Если у вас возникли вопросы, напишите нам по адресу ${mailLink}.`
      ),
    ].filter((x) => x !== null)

    const content = wrapHtml({
      title: makeTitle('Песни из мультфильмов'),
      bodyLines,
    })

    return [
      {
        filename: 'anchors.htm',
        encoding: 'cp1251',
        content,
      },
    ]
  },
}
