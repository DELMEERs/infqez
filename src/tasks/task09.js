// ПР 9: Вставка звука и видео в документ (media.htm)
// Теги: embed, audio, video+source, iframe YouTube (сл. 62-64)

const YOUTUBE_IDS = [
  'UB1O30fR-EE',
  'qz0aGYrrlhU',
  'kUMe1FH4CHE',
  'salY_Sm6mv4',
  'PlxWf493en4',
  'pQN-pnXPaVg',
  'HD13eq_Pmp8',
  'G3e-cpL7ofc',
  'bWPMSSsVdPk',
  'ok-plXXHlWw',
]

export const task09 = {
  id: 'task-09',
  number: '9',
  title: 'Вставка звука и видео',
  subtitle: 'Мультимедиа: WAV, MP3, OGG, SWF, YouTube, MP4 и WebM',
  folderHint: 'Папка MEDIA (рядом с подпапками audio, flash, video)',
  expectedFiles: ['media.htm'],
  generate(profile) {
    const { rng, el, open, close, br, makeTitle, wrapHtml, indentLines, gap } = profile

    const ytId = rng.pick(YOUTUBE_IDS)
    const closeEmbed = rng.chance(0.65)
    const makeEmbed = (attrs) =>
      closeEmbed ? el('embed', '', attrs) : open('embed', attrs)

    const wavAttrs = rng.shuffle([
      ['src', 'audio/hcopter.wav'],
      ['autostart', 'false'],
      ['width', '300'],
      ['height', '20'],
    ])

    const mp3Attrs = rng.shuffle([
      ['src', 'audio/nature.mp3'],
      ['autostart', 'false'],
      ['width', '300'],
      ['height', '20'],
    ])

    const oggAttrs = rng.shuffle([
      ['src', 'audio/nature.ogg'],
      ['controls', 'controls'],
      ['width', '300'],
      ['height', '20'],
    ])

    const cubeAttrs = rng.shuffle([
      ['src', 'flash/cube.swf'],
      ['width', '257'],
      ['height', '200'],
    ])

    const lightbotAttrs = rng.shuffle([
      ['src', 'flash/lightbot.swf'],
      ['width', '640'],
      ['height', '480'],
    ])

    const ytWidth = rng.pick(['560', '480', '425'])
    const ytHeight = ytWidth === '560' ? '315' : ytWidth === '480' ? '360' : '350'
    const ytIframe = el('iframe', '', [
      ['width', ytWidth],
      ['height', ytHeight],
      ['src', `https://www.youtube.com/embed/${ytId}`],
      ['frameborder', '0'],
    ])

    const mp4Source = `<source src="video/finish.mp4" type='video/mp4; codecs="avc1.42E01E, mp4a.40.2"'>`
    const webmSource = `<source src="video/finish.webm" type='video/webm; codecs="vp8, vorbis"'>`

    const mp4Video = [
      open('video', [
        ['width', '320'],
        ['height', '240'],
        ['controls', 'controls'],
      ]),
      ...indentLines([mp4Source], 1),
      close('video'),
    ].join(profile.eol)

    const webmVideo = [
      open('video', [
        ['width', '320'],
        ['height', '240'],
        ['controls', 'controls'],
      ]),
      ...indentLines([webmSource], 1),
      close('video'),
    ].join(profile.eol)

    const bodyLines = [
      el('h1', 'Мультимедиа на веб-странице'),
      gap(),
      el('h2', 'Звуки'),
      el('p', `Так гудит вертолёт (формат WAV):${br()}${profile.eol}${makeEmbed(wavAttrs)}`),
      el(
        'p',
        `Этот звук сгенерирован с помощью бесплатного сервиса ${el('a', 'http://naturesoundsfor.me', [['href', 'http://naturesoundsfor.me/']])}:${br()}${profile.eol}формат MP3:${br()}${profile.eol}${makeEmbed(mp3Attrs)}`
      ),
      el('p', `формат OGG:${br()}${profile.eol}${el('audio', '', oggAttrs)}`),
      gap(),
      el('h2', 'Флэш-ролики'),
      el(
        'p',
        `Флэш-анимация с кубом, который вращается с помощью мыши:${br()}${profile.eol}${makeEmbed(cubeAttrs)}`
      ),
      el(
        'p',
        `Это логическая игра ${el('i', 'Lightbot')}, с помощью которой дети могут научиться основам программирования (с сайта ${el('a', 'noplay.ru', [['href', 'http://noplay.ru/logic/light_bot.htm']])}):${br()}${profile.eol}${makeEmbed(lightbotAttrs)}`
      ),
      gap(),
      el('h2', 'Видео'),
      el('p', `Ролик с сервиса Youtube:${br()}${profile.eol}${ytIframe}`),
      el('p', `Видео в формате MP4:${br()}${profile.eol}${mp4Video}`),
      el('p', `Видео в формате WebM:${br()}${profile.eol}${webmVideo}`),
    ].filter((x) => x !== null)

    const content = wrapHtml({
      title: makeTitle('Мультимедиа на веб-странице', { includeAuthor: false }),
      bodyLines,
    })

    return [
      {
        filename: 'media.htm',
        encoding: 'cp1251',
        content,
      },
    ]
  },
}
