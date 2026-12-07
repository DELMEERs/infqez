// ПР 5 (№ 28-а): Оформление текста (text.htm)
// Логическая разметка em, dfn, sup, sub, pre + исправление формул (сл. 31-34)

export function buildTextHtml(profile, { withCss = false } = {}) {
  const { rng, el, dash, q, makeTitle, wrapHtml, wrapText, gap, eol } = profile
  const d = dash()
  const nb = profile.nb
  const op = (o) => (profile.mathSpace ? ` ${o} ` : o)
  const sup2 = el('sup', '2')
  const sup3 = el('sup', '3')

  const v = (name) =>
    withCss
      ? el('span', name, [['class', 'formula']])
      : el('em', name)

  const formulaP = (inner) =>
    withCss
      ? el('p', inner, [['class', 'formula']])
      : el('p', inner, [['align', 'center']])

  const defP = (inner) =>
    withCss
      ? el('p', inner, [['class', 'definition']])
      : el('p', inner)

  const pascalIndent = rng.pick(['  ', '    '])
  const eqSp = rng.chance(0.5) ? ' ' : ''
  const pascalCode = [
    'program qq;',
    'var a, b: integer;',
    'begin',
    `${pascalIndent}writeln('Введите два числа');`,
    `${pascalIndent}read(a, b);`,
    `${pascalIndent}writeln(a,${eqSp}'+',${eqSp}b,${eqSp}'=',${eqSp}a+b);`,
    'end.',
  ].join(eol)

  const pIntro = wrapText(
    `Часто при организации связи между двумя компьютерами за одним компьютером закрепляется роль поставщика ресурсов (программ, данных и т.д.), а за другим${nb}${d} роль пользователя этих ресурсов. В этом случае первый компьютер называется ${el('em', 'сервером')}, а второй${nb}${d} ${el('em', 'клиентом')} или рабочей станцией.`
  )

  const pServer = wrapText(
    `${el('dfn', 'Сервер')} (англ. ${el('em', 'serve')}${nb}${d} обслуживать)${nb}${d} это высокопроизводительный компьютер с большим объёмом внешней памяти, который обеспечивает обслуживание других компьютеров путем управления распределением дорогостоящих ресурсов совместного пользования (программ, данных и периферийного оборудования).`
  )

  const pClient = wrapText(
    `${el('dfn', 'Клиент')} (англ. ${el('em', 'client')})${nb}${d} любой компьютер, имеющий доступ к услугам сервера. Клиентом также называют прикладную программу, которая от имени пользователя получает услуги сервера. Соответственно, программное обеспечение, которое позволяет компьютеру предоставлять услуги другому компьютеру, называют сервером${nb}${d} так же, как и сам компьютер.`
  )

  // Исправленные формулы (катеты/гипотенуза + 2H2 + O2 = 2H2O)
  const f1 = withCss
    ? `a${sup2}${op('+')}b${sup2}${op('=')}c${sup2},`
    : `${el('em', 'a')}${sup2}${op('+')}${el('em', 'b')}${sup2}${op('=')}${el('em', 'c')}${sup2},`

  const f2 = withCss
    ? `a${sup3}${op('-')}b${sup3}${op('=')}(a${op('-')}b)(a${sup2}${op('+')}ab${op('+')}b${sup2}).`
    : `${el('em', 'a')}${sup3}${op('-')}${el('em', 'b')}${sup3}${op('=')}(${el('em', 'a')}${op('-')}${el('em', 'b')})(${el('em', 'a')}${sup2}${op('+')}${el('em', 'ab')}${op('+')}${el('em', 'b')}${sup2}).`

  const f3 = `2H${el('sub', '2')} + O${el('sub', '2')} = 2H${el('sub', '2')}O.`

  const bodyLines = [
    el('h1', 'Примеры оформления текста'),
    gap(),
    el('h2', `Сети типа ${q('клиент-сервер')}`),
    el('p', pIntro),
    defP(pServer),
    defP(pClient),
    gap(),
    el('h2', 'Математические формулы'),
    el('p', 'Пифагор доказал, что'),
    formulaP(f1),
    el(
      'p',
      `где ${v('a')} и ${v('b')}${nb}${d} длины двух катетов, а ${v('c')}${nb}${d} длина гипотенузы прямоугольного треугольника.`
    ),
    el('p', 'Разность кубов чисел может быть представлена в виде'),
    formulaP(f2),
    gap(),
    el('h2', 'Химические формулы'),
    el('p', 'Вода получается в результате окисления водорода по уравнению'),
    formulaP(f3),
    gap(),
    el('h2', 'Текст программы'),
    el('pre', eol + pascalCode + eol),
  ].filter((x) => x !== null)

  return wrapHtml({
    title: makeTitle('Примеры оформления текста'),
    cssFiles: withCss ? ['mystyle.css'] : [],
    bodyLines,
  })
}

export const task05 = {
  id: 'task-05',
  number: '5 (28-а)',
  title: 'Оформление текста',
  subtitle: 'Логическая разметка, формулы (sup/sub) и код на Паскале',
  folderHint: 'Корень папки (рядом с исходным text.htm)',
  expectedFiles: ['text.htm'],
  generate(profile) {
    return [
      {
        filename: 'text.htm',
        encoding: 'cp1251',
        content: buildTextHtml(profile, { withCss: false }),
      },
    ]
  },
}
