// Склонение русских имён и фамилий в родительный падеж («работа Василия Пупкина»)

const INDECLINABLE_VOWEL_ENDINGS = ['у', 'ю', 'е', 'о', 'и', 'э']

const INDECLINABLE_SURNAME_ENDINGS = [
  'енко', 'анко', 'онко', 'инко', 'яко', 'ко',
  'их', 'ых', 'ово', 'аго', 'яго',
  ...INDECLINABLE_VOWEL_ENDINGS,
]

const MALE_NAMES_SOFT = new Set([
  'игорь', 'виль', 'наиль', 'рамиль', 'шамиль', 'камиль', 'эмиль', 'марсель', 'даниэль', 'рафаэль',
])

const FEMALE_NAMES_SOFT = new Set([
  'любовь', 'ассоль', 'николь', 'гюзель', 'гузель', 'асель', 'адель', 'мишель', 'руфь', 'юдифь',
])

const UNISEX_DIMINUTIVES = new Set(['саша', 'женя', 'валя'])

const FEMALE_FIRST_NAMES = new Set([
  'анна', 'мария', 'дарья', 'елена', 'ольга', 'ирина', 'софья', 'софия',
  'анастасия', 'виктория', 'полина', 'алина', 'екатерина', 'елизавета',
  'ксения', 'татьяна', 'наталья', 'наталия', 'юлия', 'вероника', 'арина',
  'диана', 'ульяна', 'кристина', 'маргарита', 'варвара', 'валерия', 'ева',
  'яна', 'милана', 'карина', 'светлана', 'марина', 'александра', 'евгения',
  'лидия', 'лилия', 'алиса', 'оксана', 'надежда', 'вера', 'василиса',
  'людмила', 'галина', 'валентина', 'ангелина', 'эвелина', 'аделина',
  'злата', 'евдокия', 'таисия', 'майя', 'нина', 'жанна', 'инна', 'снежана',
  'олеся', 'лариса', 'тамара', 'раиса', 'зоя', 'рита', 'виолетта', 'камилла',
  'камила', 'эмилия', 'стефания', 'мелания', 'есения', 'агата', 'аглая',
  'пелагея', 'алевтина', 'антонина', 'фаина', 'дина', 'зина', 'зинаида',
  'серафима', 'клавдия', 'элла', 'эмма', 'бэлла', 'белла', 'роза', 'клара',
  'римма', 'лилиана', 'юлиана', 'марианна', 'марьяна', 'богдана', 'руслана',
  'влада', 'владислава', 'мирослава', 'ярослава', 'станислава', 'дарина',
  'зарина', 'сабина', 'альбина', 'регина', 'мадина', 'амина', 'василина',
  'виталина', 'анжелика', 'анжела', 'эльвира', 'эльмира', 'зульфия', 'диляра',
  'лейла', 'милена', 'нелли',
  'юля', 'настя', 'даша', 'маша', 'катя', 'таня', 'лена', 'оля', 'вика',
  'лиза', 'соня', 'ксюша', 'наташа', 'маруся', 'аня', 'ира', 'поля', 'ася', 'вара',
])

const MALE_FIRST_NAMES = new Set([
  'павел', 'лёв', 'лев', 'пётр', 'петр', 'илья', 'никита', 'данила', 'савва',
  'фома', 'кузьма', 'лука', 'добрыня', 'василий', 'дмитрий', 'алексей',
  'андрей', 'сергей', 'николай', 'матвей', 'тимофей', 'арсений', 'евгений',
  'георгий', 'григорий', 'виталий', 'анатолий', 'валерий', 'юрий', 'савелий',
  'аркадий', 'геннадий', 'артемий', 'антоний', 'парфений', 'аполлоний',
  'иннокентий', 'лаврентий', 'леонтий', 'терентий', 'викентий', 'дементий',
  'климентий', 'афанасий', 'димитрий', 'елисей', 'александр', 'артём', 'артем',
  'максим', 'иван', 'михаил', 'даниил', 'данил', 'кирилл', 'кирил', 'егор',
  'ярослав', 'роман', 'владимир', 'константин', 'фёдор', 'федор', 'семён',
  'семен', 'степан', 'глеб', 'борис', 'денис', 'олег', 'марк', 'яков',
  'тимур', 'руслан', 'вячеслав', 'владислав', 'станислав', 'мирослав',
  'святослав', 'ростислав', 'всеволод', 'антон', 'вадим', 'виктор', 'леонид',
  'эдгар', 'эдуард', 'артур', 'альберт', 'роберт', 'герман', 'богдан',
  'захар', 'макар', 'платон', 'прохор', 'назар', 'тарас', 'филипп', 'родион',
  'демид', 'давид', 'марат', 'ренат', 'ринат', 'дамир', 'амир', 'эльдар', 'ильдар',
  'миша', 'вова', 'дима', 'коля', 'петя', 'вася', 'ваня', 'лёша', 'леша',
  'серёжа', 'сережа', 'гоша', 'стёпа', 'степа', 'тёма', 'тема', 'рома',
  'костя', 'федя', 'сеня', 'гена', 'витя', 'толя', 'юра', 'слава', 'боря',
  'гриша', 'паша', 'яша', 'даня',
])

const FEMALE_SURNAME_PATTERNS = [
  { ends: 'ова', rep: 'овой' },
  { ends: 'ева', rep: 'евой' },
  { ends: 'ёва', rep: 'ёвой' },
  { ends: 'ина', rep: 'иной' },
  { ends: 'ына', rep: 'ыной' },
  { ends: 'ская', rep: 'ской' },
  { ends: 'цкая', rep: 'цкой' },
  { ends: 'ая', rep: 'ой' },
  { ends: 'яя', rep: 'ей' },
]

const MALE_SURNAME_PATTERNS = [
  { ends: 'ский', rep: 'ского' },
  { ends: 'цкий', rep: 'цкого' },
  { ends: 'кий', rep: 'кого' },
  { ends: 'гий', rep: 'гого' },
  { ends: 'хий', rep: 'хого' },
  { ends: 'ый', rep: 'ого' },
  { ends: 'ой', rep: 'ого' },
  { ends: 'ий', rep: 'его' },
]

// Имена с беглыми гласными и особыми формами родительного падежа
const IRREGULAR_NAMES = {
  'павел': 'Павла',
  'лёв': 'Льва',
  'лев': 'Льва',
  'пётр': 'Петра',
  'петр': 'Петра',
  'любовь': 'Любови',
}

function matchCase(orig, result) {
  if (!orig) return result
  if (orig === orig.toUpperCase()) return result.toUpperCase()
  if (orig[0] === orig[0].toUpperCase()) {
    return result[0].toUpperCase() + result.slice(1)
  }
  return result.toLowerCase()
}

function isConsonant(ch) {
  return 'бвгджзклмнпрстфхцчшщ'.includes(ch)
}

function isSibilantOrVelar(ch) {
  return 'гкхжчшщ'.includes(ch)
}

function isKnownFemaleName(low) {
  return FEMALE_FIRST_NAMES.has(low) || FEMALE_NAMES_SOFT.has(low)
}

function isKnownMaleName(low) {
  return MALE_FIRST_NAMES.has(low) || MALE_NAMES_SOFT.has(low)
}

function detectGender(words) {
  const lows = words.map((w) => w.toLowerCase())

  // 1. Отчества (однозначный маркер пола)
  for (const low of lows) {
    if (low.endsWith('овна') || low.endsWith('евна') || low.endsWith('ична') || low.endsWith('инична')) {
      return 'f'
    }
    if (low.endsWith('ович') || low.endsWith('евич')) {
      return 'm'
    }
  }

  // 2. Однозначные мужские и женские личные имена (кроме унисекс-уменьшительных Саша/Женя/Валя)
  for (const low of lows) {
    if (isKnownFemaleName(low)) return 'f'
    if (isKnownMaleName(low)) return 'm'
  }

  // 3. Однозначные окончания фамилий (позволяет верно определить «Саша Иванов» vs «Саша Иванова»)
  for (const low of lows) {
    if (UNISEX_DIMINUTIVES.has(low)) continue
    for (const p of FEMALE_SURNAME_PATTERNS) {
      if (low.endsWith(p.ends) && low.length > p.ends.length + 1) return 'f'
    }
    if (
      low.length > 4 &&
      (low.endsWith('ов') ||
        low.endsWith('ев') ||
        low.endsWith('ёв') ||
        low.endsWith('ин') ||
        low.endsWith('ын') ||
        low.endsWith('ский') ||
        low.endsWith('цкий'))
    ) {
      return 'm'
    }
  }

  // 4. Любое имя на -ия — женского рода
  for (const low of lows) {
    if (low.endsWith('ия') && low.length > 3) return 'f'
  }

  return 'm'
}

function declineFirstName(word, low, gender) {
  for (const end of INDECLINABLE_VOWEL_ENDINGS) {
    if (low.endsWith(end)) return word
  }

  if (low.endsWith('ий') || low.endsWith('ей') || low.endsWith('ай') || low.endsWith('ой')) {
    return matchCase(word, low.slice(0, -1) + 'я')
  }

  if (low.endsWith('ь')) {
    if (gender === 'f' || FEMALE_NAMES_SOFT.has(low)) {
      return matchCase(word, low.slice(0, -1) + 'и')
    }
    return matchCase(word, low.slice(0, -1) + 'я')
  }

  if (low.endsWith('ия') || low.endsWith('я')) {
    return matchCase(word, low.slice(0, -1) + 'и')
  }

  if (low.endsWith('а')) {
    const prev = low[low.length - 2]
    if (isSibilantOrVelar(prev)) {
      return matchCase(word, low.slice(0, -1) + 'и')
    }
    return matchCase(word, low.slice(0, -1) + 'ы')
  }

  if (isConsonant(low[low.length - 1])) {
    return matchCase(word, low + 'а')
  }

  return word
}

function declineWord(word, gender) {
  if (!word || !/^[А-ЯЁа-яё-]+$/.test(word)) return word
  if (word.includes('-')) {
    return word
      .split('-')
      .map((part) => declineWord(part, gender))
      .join('-')
  }

  const low = word.toLowerCase()
  if (low.length <= 2) return word

  // Имена с беглыми гласными (Павел -> Павла, Лев -> Льва, Пётр -> Петра, Любовь -> Любови)
  if (IRREGULAR_NAMES[low]) {
    return matchCase(word, IRREGULAR_NAMES[low])
  }

  // Женские слова и фамилии на согласную не склоняются (в т.ч. «Ольга Богдан», «Алиса Мельник»)
  if (gender === 'f' && isConsonant(low[low.length - 1])) {
    return word
  }

  // Известные личные имена склоняем как имена, чтобы «Марина/Кристина» не стали «Мариной/Кристиной»,
  // а «Антоний» не стал «Антонего»
  if (
    (gender === 'f' && isKnownFemaleName(low)) ||
    (gender === 'm' && isKnownMaleName(low)) ||
    UNISEX_DIMINUTIVES.has(low)
  ) {
    return declineFirstName(word, low, gender)
  }

  // Несклоняемые фамилии (-енко, -их, -ых, иноязычные на гласную)
  for (const end of INDECLINABLE_SURNAME_ENDINGS) {
    if (low.endsWith(end)) return word
  }

  // Женские фамилии (-ова, -ева, -ина, -ская, -ая)
  for (const p of FEMALE_SURNAME_PATTERNS) {
    if (low.endsWith(p.ends) && low.length > p.ends.length + 1) {
      return matchCase(word, low.slice(0, -p.ends.length) + p.rep)
    }
  }

  // Мужские адъективные фамилии (-ский, -цкий, -ый, -ой, -ий)
  for (const p of MALE_SURNAME_PATTERNS) {
    if (low.endsWith(p.ends) && low.length > p.ends.length + 1) {
      if (
        p.ends === 'ий' &&
        !low.endsWith('ский') &&
        !low.endsWith('цкий') &&
        !low.endsWith('ний') &&
        !low.endsWith('чий')
      ) {
        return matchCase(word, low.slice(0, -1) + 'я')
      }
      return matchCase(word, low.slice(0, -p.ends.length) + p.rep)
    }
  }

  return declineFirstName(word, low, gender)
}

/**
 * Converts a full Russian name to genitive case for "<Title>: работа <Кого?>".
 * Examples:
 *  "Василий Пупкин" -> "Василия Пупкина"
 *  "Морогин Дмитрий" -> "Морогина Дмитрия"
 *  "Смирнова Анна" -> "Смирновой Анны"
 */
export function toGenitiveName(fullName) {
  const cleaned = (fullName || '').trim().replace(/\s+/g, ' ')
  if (!cleaned) return ''
  const words = cleaned.split(' ')
  const gender = detectGender(words)
  return words.map((w) => declineWord(w, gender)).join(' ')
}
