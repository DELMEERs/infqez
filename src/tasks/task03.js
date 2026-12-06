// ПР 3: Списки (lists.htm)
// Нумерованные и многоуровневые маркированные списки + исправление фактических ошибок (сл. 22-24)

export const task03 = {
  id: 'task-03',
  number: '3',
  title: 'Списки',
  subtitle: 'Устройство компьютера: нумерованный и многоуровневый списки',
  folderHint: 'Корень папки (рядом с исходным lists.htm)',
  expectedFiles: ['lists.htm'],
  generate(profile) {
    const { rng, el, open, close, dash, makeTitle, wrapHtml, indentLines, gap } = profile
    const d = dash()
    const nb = '&nbsp;'

    const sysUnitItems = rng.chance(0.5)
      ? [
          'материнская плата',
          'процессор',
          'внутренняя память',
          'винчестер',
          'блок питания',
        ]
      : rng.shuffle([
          'материнская плата',
          'процессор',
          'внутренняя память',
          'винчестер',
          'блок питания',
        ])

    const inputDevices = rng.shuffle(['графический планшет', 'микрофон', 'сканер'])
    const outputDevices = rng.shuffle([
      'принтер',
      'плоттер',
      'монитор',
      'звуковые колонки',
    ])
    const specialDevices = rng.chance(0.6)
      ? [
          'флэш-диски',
          'переносной жёсткий диск',
          'источник бесперебойного питания',
        ]
      : rng.shuffle([
          'флэш-диски',
          'переносной жёсткий диск',
          'источник бесперебойного питания',
        ])

    const olAttrs = rng.chance(0.35) ? [['type', '1']] : []
    const outerUlAttrs = rng.chance(0.4) ? [['type', 'disc']] : []
    const innerUlType = rng.pick([null, 'circle', 'square'])
    const innerUlAttrs = innerUlType ? [['type', innerUlType]] : []

    const makeSubList = (items) => [
      open('ul', innerUlAttrs),
      ...indentLines(items.map((item) => el('li', item)), 1),
      close('ul'),
    ]

    const baseTitle = rng.pick([
      'Задание по теме «Списки»',
      'Устройство компьютера',
    ])

    const bodyLines = [
      el('h1', 'Устройство компьютера'),
      el(
        'p',
        'Настольный компьютер обычно состоит из системного блока и подключенных к нему внешних устройств.'
      ),
      gap(),
      el('h2', 'Системный блок'),
      el('p', 'В системном блоке расположены:'),
      open('ol', olAttrs),
      ...indentLines(sysUnitItems.map((i) => el('li', i)), 1),
      close('ol'),
      gap(),
      el('h2', 'Внешние устройства'),
      el('p', 'Внешние устройства можно разделить на группы:'),
      open('ul', outerUlAttrs),
      ...indentLines(
        [
          `${open('li')}устройства ввода${nb}${d} через них человек вводит информацию в компьютер:`,
          ...indentLines(makeSubList(inputDevices), 1),
          close('li'),
          `${open('li')}устройства вывода${nb}${d} через них человек получает информацию от компьютера:`,
          ...indentLines(makeSubList(outputDevices), 1),
          close('li'),
          `${open('li')}специальные устройства:`,
          ...indentLines(makeSubList(specialDevices), 1),
          close('li'),
        ],
        1
      ),
      close('ul'),
    ].filter((x) => x !== null)

    const content = wrapHtml({
      title: makeTitle(baseTitle, { includeAuthor: false }),
      bodyLines,
    })

    return [
      {
        filename: 'lists.htm',
        encoding: 'cp1251',
        content,
      },
    ]
  },
}
