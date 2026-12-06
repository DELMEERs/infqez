// Склонение русских имён и фамилий в родительный падеж («работа Василия Пупкина»)

const INDECLINABLE_ENDINGS = [
  'енко', 'анко', 'онко', 'инко', 'яко', 'ко',
  'их', 'ых', 'ово', 'аго', 'яго',
  'у', 'ю', 'е', 'о', 'и', 'э',
]

const MALE_NAMES_SOFT = new Set([
  'игорь', 'виль', 'наиль', 'рамиль', 'шамиль', 'камиль', 'эмиль', 'марсель', 'даниэль', 'рафаэль',
])

const FEMALE_NAMES_SOFT = new Set([
  'любовь', 'ассоль', 'николь', 'гюзель', 'асель', 'адель', 'мишель',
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

const IRREGULAR_NAMES = {
  'павел': 'Павла',
  'лёв': 'Льва',
  'лев': 'Льва',
  'пётр': 'Петра',
  'петр': 'Петра',
  'илья': 'Ильи',
  'никита': 'Никиты',
  'данила': 'Данилы',
  'савва': 'Саввы',
  'фома': 'Фомы',
  'кузьма': 'Кузьмы',
  'лука': 'Луки',
  'любовь': 'Любови',
  'мария': 'Марии',
  'дарья': 'Дарьи',
  'софья': 'Софьи',
  'софия': 'Софии',
  'анастасия': 'Анастасии',
  'виктория': 'Виктории',
  'юлия': 'Юлии',
  'наталья': 'Натальи',
  'наталия': 'Наталии',
  'татьяна': 'Татьяны',
  'ксения': 'Ксении',
  'евгения': 'Евгении',
  'валерия': 'Валерии',
  'лидия': 'Лидии',
  'лилия': 'Лилии',
  'александра': 'Александры',
  'екатерина': 'Екатерины',
  'елизавета': 'Елизаветы',
  'вероника': 'Вероники',
  'полина': 'Полины',
  'алина': 'Алины',
  'арина': 'Арины',
  'ульяна': 'Ульяны',
  'диана': 'Дианы',
  'ольга': 'Ольги',
  'ирина': 'Ирины',
  'елена': 'Елены',
  'анна': 'Анны',
  'яна': 'Яны',
  'василий': 'Василия',
  'дмитрий': 'Дмитрия',
  'алексей': 'Алексея',
  'андрей': 'Андрея',
  'сергей': 'Сергея',
  'николай': 'Николая',
  'матвей': 'Матвея',
  'тимофей': 'Тимофея',
  'арсений': 'Арсения',
  'евгений': 'Евгения',
  'георгий': 'Георгия',
  'григорий': 'Григория',
  'виталий': 'Виталия',
  'анатолий': 'Анатолия',
  'валерий': 'Валерия',
  'юрий': 'Юрия',
  'савелий': 'Савелия',
  'аркадий': 'Аркадия',
  'геннадий': 'Геннадия',
  'артемий': 'Артемия',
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

function detectGender(words) {
  for (const w of words) {
    const low = w.toLowerCase()
    if (FEMALE_NAMES_SOFT.has(low)) return 'f'
    if (MALE_NAMES_SOFT.has(low)) return 'm'
    for (const p of FEMALE_SURNAME_PATTERNS) {
      if (low.endsWith(p.ends) && low.length > p.ends.length + 1) return 'f'
    }
    if (
      ['анна', 'мария', 'дарья', 'елена', 'ольга', 'ирина', 'софья', 'софия',
       'анастасия', 'виктория', 'полина', 'алина', 'екатерина', 'елизавета',
       'ксения', 'татьяна', 'наталья', 'юлия', 'вероника', 'арина', 'диана',
       'ульяна', 'кристина', 'маргарита', 'варвара', 'валерия', 'ева', 'яна',
       'милана', 'карина', 'светлана', 'марина', 'юля', 'настя', 'даша', 'маша',
       'катя', 'саша', 'таня', 'лена', 'оля', 'вика', 'лиза', 'соня'].includes(low)
    ) {
      return 'f'
    }
  }
  return 'm'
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

  // Already irregular known first name
  if (IRREGULAR_NAMES[low]) {
    return matchCase(word, IRREGULAR_NAMES[low])
  }

  // Indeclinable surnames/names (-енко, -их, -ых, vowel-ending foreign)
  for (const end of INDECLINABLE_ENDINGS) {
    if (low.endsWith(end)) return word
  }

  // Female surnames (-ова, -ева, -ина, -ская, -ая)
  for (const p of FEMALE_SURNAME_PATTERNS) {
    if (low.endsWith(p.ends) && low.length > p.ends.length + 1) {
      return matchCase(word, low.slice(0, -p.ends.length) + p.rep)
    }
  }

  // Female words ending on consonant (e.g. "Морогин" as female? Usually female consonant surnames don't decline)
  if (gender === 'f' && isConsonant(low[low.length - 1])) {
    return word
  }

  // Male adjectival surnames (-ский, -цкий, -ый, -ой, -ий)
  for (const p of MALE_SURNAME_PATTERNS) {
    if (low.endsWith(p.ends) && low.length > p.ends.length + 1) {
      // Distinguish first names like Алексей (ends -ей), Василий (ends -ий handled in IRREGULAR_NAMES)
      if (p.ends === 'ий' && !low.endsWith('ский') && !low.endsWith('цкий') && !low.endsWith('ний') && !low.endsWith('чий')) {
        return matchCase(word, low.slice(0, -1) + 'я')
      }
      return matchCase(word, low.slice(0, -p.ends.length) + p.rep)
    }
  }

  // Names/surnames ending in -ей (Алексей, Сергей, Воробей)
  if (low.endsWith('ей') || low.endsWith('ай') || low.endsWith('ой')) {
    return matchCase(word, low.slice(0, -1) + 'я')
  }

  // Soft sign -ь
  if (low.endsWith('ь')) {
    if (gender === 'f' || FEMALE_NAMES_SOFT.has(low)) {
      return matchCase(word, low.slice(0, -1) + 'и')
    }
    return matchCase(word, low.slice(0, -1) + 'я')
  }

  // Words ending in -ия (Мария, Анастасия)
  if (low.endsWith('ия')) {
    return matchCase(word, low.slice(0, -1) + 'и')
  }

  // Words ending in -я (Дарья, Илья, Ваня)
  if (low.endsWith('я')) {
    return matchCase(word, low.slice(0, -1) + 'и')
  }

  // Words ending in -а (Никита, Анна, Ольга, Кожемяка)
  if (low.endsWith('а')) {
    const prev = low[low.length - 2]
    if (isSibilantOrVelar(prev)) {
      return matchCase(word, low.slice(0, -1) + 'и')
    }
    return matchCase(word, low.slice(0, -1) + 'ы')
  }

  // Standard male consonant endings (Иванов -> Иванова, Морогин -> Морогина, Иван -> Ивана)
  if (isConsonant(low[low.length - 1])) {
    return matchCase(word, low + 'а')
  }

  return word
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
