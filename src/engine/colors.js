// Процедурная генерация уникальных гармоничных и контрастных CSS-цветов (HSL -> HEX)
// Гарантирует уникальную палитру для каждого ученика при 100% читаемости текста

export function hslToHex(h, s, l) {
  const hh = ((h % 360) + 360) % 360
  const ss = Math.max(0, Math.min(100, s)) / 100
  const ll = Math.max(0, Math.min(100, l)) / 100

  const c = (1 - Math.abs(2 * ll - 1)) * ss
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1))
  const m = ll - c / 2

  let r = 0
  let g = 0
  let b = 0
  if (hh < 60) {
    r = c; g = x; b = 0
  } else if (hh < 120) {
    r = x; g = c; b = 0
  } else if (hh < 180) {
    r = 0; g = c; b = x
  } else if (hh < 240) {
    r = 0; g = x; b = c
  } else if (hh < 300) {
    r = x; g = 0; b = c
  } else {
    r = c; g = 0; b = x
  }

  const toHex = (v) =>
    Math.round((v + m) * 255)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase()

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

/**
 * Уникальная светлая читаемая палитра для ПР 6 (mystyle.css):
 * - Светлый фон body
 * - Контрастный тёмный текст body
 * - Другой цвет заголовка h1
 * - Тёмный фон + светлые буквы для h2
 * - Цвет рамки для p.definition
 */
export function generateLightTheme(rng) {
  const baseHue = rng.int(0, 359)
  // Сдвигаем тон заголовка так, чтобы он заметно отличался от основного текста
  const accentShift = rng.pick([
    rng.int(25, 65),
    rng.int(150, 215),
    rng.int(290, 335),
  ])
  const accentHue = (baseHue + accentShift) % 360
  const h2Hue = (baseHue + rng.int(-25, 25) + 360) % 360

  const bg = hslToHex(baseHue, rng.int(22, 52), rng.int(92, 97))
  const text = hslToHex(baseHue, rng.int(12, 32), rng.int(11, 21))
  const h1 = hslToHex(accentHue, rng.int(48, 82), rng.int(22, 34))
  const h2Bg = hslToHex(h2Hue, rng.int(42, 78), rng.int(18, 30))
  const h2Text = rng.chance(0.45)
    ? '#FFFFFF'
    : hslToHex(h2Hue, rng.int(20, 45), rng.int(94, 98))
  const border = hslToHex(accentHue, rng.int(35, 68), rng.int(34, 48))

  return { bg, text, h1, h2Bg, h2Text, border }
}

/**
 * Уникальная светлая палитра на тёмном фоне back.jpg для ПР 8 (img.htm + mystyle.css):
 * - Светлый читаемый текст body
 * - Яркий пастельный цвет заголовков h1, h2
 * - Отдельный контрастный светлый цвет для .name
 */
export function generateDarkBgTheme(rng) {
  const hHue = rng.int(0, 359)
  const nameHue = (hHue + rng.int(80, 240)) % 360
  const textHue = rng.int(0, 359)

  const text = rng.chance(0.3)
    ? '#FFFFFF'
    : hslToHex(textHue, rng.int(8, 28), rng.int(89, 96))
  const h = hslToHex(hHue, rng.int(62, 92), rng.int(74, 86))
  const name = hslToHex(nameHue, rng.int(68, 96), rng.int(68, 82))

  return { text, h, name }
}

/**
 * Уникальный оттенок серого для th в ПР 13 (europe.css)
 */
export function generateGrayHex(rng) {
  const v = rng.int(180, 222)
  const hex = v.toString(16).padStart(2, '0').toUpperCase()
  return `#${hex}${hex}${hex}`
}
