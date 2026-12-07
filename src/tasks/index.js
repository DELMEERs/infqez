import { task02 } from './task02.js'
import { task03 } from './task03.js'
import { task04 } from './task04.js'
import { task05 } from './task05.js'
import { task06 } from './task06.js'
import { task07 } from './task07.js'
import { task08 } from './task08.js'
import { task09 } from './task09.js'
import { task10 } from './task10.js'
import { task11 } from './task11.js'
import { task12 } from './task12.js'
import { task13 } from './task13.js'

const RAW_TASKS = [
  task02,
  task03,
  task04,
  task05,
  task06,
  task07,
  task08,
  task09,
  task10,
  task11,
  task12,
  task13,
]

// Каждый сгенерированный файл дополнительно проходит через «человеческие мелочи»
// профиля ученика (хвостовые пробелы, пустые строки, сбитый отступ и т.п.).
export const TASKS = RAW_TASKS.map((task) => ({
  ...task,
  generate(profile) {
    return task.generate(profile).map((file) => profile.slipFile(file))
  },
}))
