// ПР 12: Использование JavaScript (valaam.htm + valaam.css + valaam.js)
// Строго синтаксис презентации (сл. 94-101): function, var, getElementById, onMouseOver, onClick, alert
// Максимальная свобода в именах классов, ID, форм, функций и переменных (включая школьный транслит)

const HIDDEN_IDS = ['details', 'more', 'skryty', 'dop', 'dop_text', 'info', 'block_more']
const HIDDEN_CLASSES = ['hidden', 'skryt', 'hide', 'dop_block']
const FLOAT_LEFT_CLASSES = ['pic_left', 'foto1', 'kartinka', 'photo_left', 'blok1']
const FLOAT_RIGHT_CLASSES = ['pic_right', 'foto2', 'rezba', 'photo_right', 'blok2']
const FORM_NAMES = ['quiz', 'vopros', 'test', 'forma', 'city_form']
const INPUT_NAMES = ['answer', 'otvet', 'city', 'gorod', 'ans']
const FN_SHOW = ['show', 'pokazat', 'openBlock', 'showBlock', 'otkryt']
const FN_HIDE = ['hide', 'skryt', 'closeBlock', 'hideBlock', 'zakryt']
const FN_CHECK = ['check', 'proverka', 'checkAnswer', 'proverit', 'testCity']
const VAR_NAMES = ['elem', 'el', 'blk', 'box', 'b']
const PARAM_NAMES = ['name', 'id', 'blockId', 'imya']

export const task12 = {
  id: 'task-12',
  number: '12',
  title: 'Использование JavaScript',
  subtitle: 'Остров Валаам: живой рисунок, скрытый блок и тест-форма',
  folderHint: 'Папка SCRIPT (рядом с подпапкой images)',
  expectedFiles: ['valaam.htm', 'valaam.css', 'valaam.js'],
  generate(profile) {
    const {
      rng,
      el,
      open,
      close,
      br,
      dash,
      q,
      makeTitle,
      wrapHtml,
      wrapText,
      formatHex,
      z,
      formatCssRule,
      formatCssSheet,
      indentLines,
      gap,
      eol,
      js,
    } = profile

    const d = dash()
    const nb = '&nbsp;'

    // Уникальный набор «школьных» имён для данного ученика
    const hiddenId = rng.pick(HIDDEN_IDS)
    const hiddenClass = rng.pick(HIDDEN_CLASSES)
    const leftClass = rng.pick(FLOAT_LEFT_CLASSES)
    const rightClass = rng.pick(FLOAT_RIGHT_CLASSES)
    const formName = rng.pick(FORM_NAMES)
    const inputName = rng.pick(INPUT_NAMES)
    const fnShow = rng.pick(FN_SHOW)
    const fnHide = rng.pick(FN_HIDE)
    const fnCheck = rng.pick(FN_CHECK)
    const varName = rng.pick(VAR_NAMES)
    const paramName = rng.pick(PARAM_NAMES)

    const liveImg = open('img', [
      ['src', 'images/valaam_gray.gif'],
      ['border', '0'],
      ['onMouseOver', "this.src='images/valaam.gif'"],
      ['onMouseOut', "this.src='images/valaam_gray.gif'"],
    ])
    const liveLogo = el('a', liveImg, [['href', 'http://valaam.ru']])

    const leftPhotoBlock = [
      open('div', [['class', leftClass]]),
      ...indentLines(
        [
          open('img', [
            ['src', 'images/valaam.jpg'],
            ['alt', 'Остров Валаам'],
          ]),
          el(
            'p',
            `Фото А.${nb}Колыбалова (${el('a', 'www.rg.ru', [['href', 'http://www.rg.ru']])})`
          ),
        ],
        1
      ),
      close('div'),
    ].join(eol)

    const rightPhotoBlock = [
      open('div', [['class', rightClass]]),
      ...indentLines(
        [
          open('img', [
            ['src', 'images/pristan.jpg'],
            ['alt', 'На пристани'],
          ]),
          el(
            'p',
            `К.${nb}Гоголев. ${q('На пристани')}${br()}(резьба по дереву)`
          ),
        ],
        1
      ),
      close('div'),
    ].join(eol)

    const p1 = wrapText(
      `Валаам${nb}${d} остров в северной части Ладожского озера, самый большой в составе Валаамского архипелага. На острове расположен посёлок Валаам, входящий в Сортавальское городское поселение, и Валаамский ставропигиальный мужской монастырь, являющийся памятником русского зодчества. Название острова, возможно, происходит от финно-угорского слова ${q('валамо')}${nb}${d} высокая (горная) земля.`
    )

    const showLink = el('a', 'гениев творчества и науки', [
      ['href', '#'],
      ['onClick', `${fnShow}('${hiddenId}'); return false;`],
    ])
    const p2 = wrapText(
      `Остров неоднократно посещали императоры Александр${nb}I и Александр${nb}II, другие члены императорской фамилии. Также приезжал на Валаам святитель Игнатий (Брянчанинов). Природа Валаама вдохновляла известнейших ${showLink}.`
    )

    const pHidden1 = wrapText(
      `Здесь побывали художники И.И.${nb}Шишкин, Ф.А.${nb}Васильев, А.И.${nb}Куинджи, писатели и поэты Н.С.${nb}Лесков, Ф.И.${nb}Тютчев, А.Н.${nb}Апухтин, И.С.${nb}Шмелёв, Б.К.${nb}Зайцев, композиторы П.И.${nb}Чайковский, А.К.${nb}Глазунов, учёные М.Н.${nb}Миклухо-Маклай, Д.И.${nb}Менделеев и множество других. В XIX${nb}веке во время своего путешествия по России остров посетил Александр Дюма-отец.`
    )

    const pHidden2 = wrapText(
      `Хорошо известны валаамские пейзажи, написанные И.И.${nb}Шишкиным (${q('Вид Валаама')}, 1860), А.И.${nb}Куинджи (${q('На острове Валаам')}, 1873) и Николаем Рерихом (${q('Святой остров')}, 1917). Ряд современных художников, в частности, известный петрозаводский график А.И.${nb}Авдышев, в 1970-х годах создал серию черно-белых линогравюр. Приезжал на Валаам и посвящал ему свои работы мастер объёмной резьбы по дереву, сортавальский художник Кронид Гоголев.`
    )

    const hideLink = el('a', 'Свернуть', [
      ['href', '#'],
      ['onClick', `${fnHide}('${hiddenId}'); return false;`],
    ])

    const hiddenDiv = [
      open('div', [
        ['id', hiddenId],
        ['class', hiddenClass],
      ]),
      ...indentLines(
        [
          el('p', pHidden1),
          rightPhotoBlock,
          el('p', pHidden2),
          el('p', hideLink),
        ],
        1
      ),
      close('div'),
    ].join(eol)

    const quizForm = [
      open('form', [['name', formName]]),
      ...indentLines(
        [
          open('input', [['name', inputName]]),
          open('input', [
            ['type', 'button'],
            ['value', 'Ответить'],
            ['onClick', `${fnCheck}();`],
          ]),
        ],
        1
      ),
      close('form'),
    ].join(eol)

    const bodyLines = [
      el('h1', `Остров Валаам ${liveLogo}`),
      gap(),
      leftPhotoBlock,
      el('p', p1),
      el('p', p2),
      gap(),
      hiddenDiv,
      gap(),
      el(
        'p',
        el(
          'strong',
          `Назовите ближайший город, из которого можно приехать на о.${nb}Валаам:`
        )
      ),
      quizForm,
    ].filter((x) => x !== null)

    const htmlContent = wrapHtml({
      title: makeTitle('Валаам'),
      cssFiles: ['valaam.css'],
      jsFiles: ['valaam.js'],
      bodyLines,
    })

    // valaam.css строго по пунктам 8-10 + слайд 83, 95
    const leftMargin = rng.pick(['0 10px 5px 0', '5px 10px 5px 0', '0 12px 6px 0'])
    const rightMargin = rng.pick(['0 0 5px 10px', '5px 0 5px 10px', '0 0 6px 12px'])
    const blueColor = rng.chance(0.6) ? 'blue' : formatHex('#0000FF')

    const leftRule = formatCssRule(`.${leftClass}`, [
      ['float', 'left'],
      ['margin', leftMargin],
    ])

    const rightRule = formatCssRule(`.${rightClass}`, [
      ['float', 'right'],
      ['margin', rightMargin],
    ])

    const captionProps = [
      ['margin', z()],
      ['text-align', 'center'],
      ['font-family', 'sans-serif'],
      ['font-style', 'italic'],
      ['font-size', '80%'],
    ]
    const captionRules = [
      formatCssRule(`.${leftClass} p`, captionProps),
      formatCssRule(`.${rightClass} p`, captionProps),
    ]

    const hiddenClassRule = formatCssRule(`.${hiddenClass}`, [
      ['display', 'none'],
    ])

    const hiddenBoxPad = rng.chance(0.6)
      ? [
          ['padding-left', '10px'],
          ['padding-right', '10px'],
        ]
      : [['padding', `${z()} 10px`]]

    const hiddenIdRule = formatCssRule(`#${hiddenId}`, [
      ['background', formatHex('#EEEEFF')],
      ['border', `1px solid ${blueColor}`],
      ...hiddenBoxPad,
      ['clear', 'both'],
      ['overflow', 'hidden'],
    ])

    const cssContent = formatCssSheet([
      [leftRule, rightRule, ...captionRules],
      [hiddenClassRule, hiddenIdRule],
    ])

    // valaam.js — строго синтаксис слайдов 96 и 101!
    const qjs = js.quote
    const sp = js.spaceInParens ? ' ' : ''
    const ind = js.indent

    const makeFn = (header, bodyLinesJs) => {
      if (js.braceNewLine) {
        return [header, '{', ...bodyLinesJs.map((l) => ind + l), '}'].join(eol)
      }
      return [`${header} {`, ...bodyLinesJs.map((l) => ind + l), '}'].join(eol)
    }

    const showFnCode = makeFn(`function ${fnShow}(${sp}${paramName}${sp})`, [
      `var ${varName} = document.getElementById(${paramName});`,
      `if (${sp}${varName}${sp})`,
      `${ind}${varName}.style.display = ${qjs}block${qjs};`,
    ])

    const hideFnCode = makeFn(`function ${fnHide}(${sp}${paramName}${sp})`, [
      `var ${varName} = document.getElementById(${paramName});`,
      `if (${sp}${varName}${sp})`,
      `${ind}${varName}.style.display = ${qjs}none${qjs};`,
    ])

    const acceptLowercase = rng.chance(0.55)
    const valExpr = `${formName}.${inputName}.value`
    const condExpr = acceptLowercase
      ? `${valExpr} == ${qjs}Сортавала${qjs} || ${valExpr} == ${qjs}сортавала${qjs}`
      : `${valExpr} == ${qjs}Сортавала${qjs}`

    const okText = rng.pick(['Правильно', 'Правильно!'])
    const badText = rng.pick(['Неправильно', 'Неправильно!'])

    const checkFnCode = makeFn(`function ${fnCheck}()`, [
      `if (${sp}${condExpr}${sp})`,
      `${ind}alert(${qjs}${okText}${qjs});`,
      `else`,
      `${ind}alert(${qjs}${badText}${qjs});`,
    ])

    const jsContent = rng
      .shuffle([showFnCode, hideFnCode, checkFnCode])
      .join(eol + eol) + eol

    return [
      {
        filename: 'valaam.htm',
        encoding: 'cp1251',
        content: htmlContent,
      },
      {
        filename: 'valaam.css',
        encoding: 'cp1251',
        content: cssContent,
      },
      {
        filename: 'valaam.js',
        encoding: 'cp1251',
        content: jsContent,
      },
    ]
  },
}
