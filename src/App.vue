<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { TASKS } from './tasks/index.js'
import { createSeed } from './engine/prng.js'
import { createProfile } from './engine/profile.js'
import { toGenitiveName } from './engine/declension.js'
import { encodeContent } from './engine/cp1251.js'
import { downloadSingleFile, downloadAsZip } from './engine/download.js'
import { highlightCode } from './engine/highlight.js'

const STORAGE_NAME_KEY = 'infqez_student_name'
const STORAGE_GENITIVE_KEY = 'infqez_student_name_genitive'
const STORAGE_CLASS_KEY = 'infqez_student_class'
const STORAGE_TASK_KEY = 'infqez_last_task'

const studentName = ref('')
const customGenitive = ref('')
const editingGenitive = ref(false)
const studentClass = ref('11А')
const selectedTaskId = ref(TASKS[0].id)

const seed = ref(createSeed())
const hasGenerated = ref(false)
const isGenerating = ref(false)
const genProgress = ref(0)
const genStageText = ref('')
const justFinished = ref(false)

const downloadedMap = ref({})
const copiedFile = ref('')
const showPreview = ref(false)
const activePreviewIndex = ref(0)

let animTimers = []

function clearAnimTimers() {
  for (const id of animTimers) clearTimeout(id)
  animTimers = []
}

onMounted(() => {
  try {
    const savedName = localStorage.getItem(STORAGE_NAME_KEY)
    const savedGen = localStorage.getItem(STORAGE_GENITIVE_KEY)
    const savedClass = localStorage.getItem(STORAGE_CLASS_KEY)
    const savedTask = localStorage.getItem(STORAGE_TASK_KEY)
    if (savedName !== null) studentName.value = savedName
    if (savedGen !== null) customGenitive.value = savedGen
    if (savedClass) studentClass.value = savedClass
    if (savedTask && TASKS.some((t) => t.id === savedTask)) {
      selectedTaskId.value = savedTask
    }
  } catch {
    // localStorage unavailable
  }
})

onBeforeUnmount(() => {
  clearAnimTimers()
})

watch(studentName, (val) => {
  customGenitive.value = ''
  try {
    localStorage.setItem(STORAGE_NAME_KEY, val)
    localStorage.removeItem(STORAGE_GENITIVE_KEY)
  } catch {
    // ignore
  }
})

watch(customGenitive, (val) => {
  try {
    if (val.trim()) localStorage.setItem(STORAGE_GENITIVE_KEY, val)
    else localStorage.removeItem(STORAGE_GENITIVE_KEY)
  } catch {
    // ignore
  }
})

watch(studentClass, (val) => {
  try {
    localStorage.setItem(STORAGE_CLASS_KEY, val)
  } catch {
    // ignore
  }
})

watch(selectedTaskId, (val) => {
  clearAnimTimers()
  isGenerating.value = false
  hasGenerated.value = false
  justFinished.value = false
  downloadedMap.value = {}
  copiedFile.value = ''
  activePreviewIndex.value = 0
  showPreview.value = false
  try {
    localStorage.setItem(STORAGE_TASK_KEY, val)
  } catch {
    // ignore
  }
})

const effectiveGenitive = computed(() => {
  const custom = customGenitive.value.trim()
  if (custom) return custom
  return toGenitiveName(studentName.value)
})

const currentTask = computed(
  () => TASKS.find((t) => t.id === selectedTaskId.value) || TASKS[0]
)

const generatedFiles = computed(() => {
  const profile = createProfile(`${seed.value}:${currentTask.value.id}`, {
    name: studentName.value,
    nameGenitive: effectiveGenitive.value,
    className: studentClass.value,
  })
  const files = currentTask.value.generate(profile)
  return files.map((file) => {
    const bytes = encodeContent(file.content, file.encoding)
    return {
      ...file,
      sizeBytes: bytes.length,
    }
  })
})

const activeSwatches = computed(() => {
  for (const f of generatedFiles.value) {
    if (f.swatches && f.swatches.length) return f.swatches
  }
  return []
})

const downloadedCount = computed(() =>
  generatedFiles.value.reduce(
    (sum, f) => sum + (downloadedMap.value[f.filename] ? 1 : 0),
    0
  )
)

const allDownloaded = computed(
  () =>
    hasGenerated.value &&
    !isGenerating.value &&
    generatedFiles.value.length > 0 &&
    downloadedCount.value === generatedFiles.value.length
)

const activePreviewFile = computed(
  () => generatedFiles.value[activePreviewIndex.value] || generatedFiles.value[0]
)

const highlightedPreview = computed(() => {
  if (!activePreviewFile.value) return ''
  return highlightCode(activePreviewFile.value.content, activePreviewFile.value.filename)
})

function lowFirst(str) {
  const s = String(str || '')
  return s ? s[0].toLowerCase() + s.slice(1) : ''
}

function filesWord(n) {
  if (n === 1) return 'файл'
  if (n < 5) return 'файла'
  return 'файлов'
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} б`
  return `${(bytes / 1024).toFixed(1)} кб`
}

function runGenerationAnimation() {
  clearAnimTimers()
  isGenerating.value = true
  justFinished.value = false
  downloadedMap.value = {}
  copiedFile.value = ''
  activePreviewIndex.value = 0
  genProgress.value = 14
  genStageText.value = 'собираю структуру и отступы…'

  const nextSeed = createSeed()

  animTimers.push(
    setTimeout(() => {
      genProgress.value = 58
      genStageText.value = 'подбираю уникальные цвета и стили…'
    }, 340)
  )

  animTimers.push(
    setTimeout(() => {
      seed.value = nextSeed
      genProgress.value = 90
      genStageText.value = 'уникализирую код и кодировку…'
    }, 700)
  )

  animTimers.push(
    setTimeout(() => {
      genProgress.value = 100
      isGenerating.value = false
      hasGenerated.value = true
      justFinished.value = true
      animTimers.push(
        setTimeout(() => {
          justFinished.value = false
        }, 1600)
      )
    }, 1060)
  )
}

function handleDownloadFile(file) {
  downloadSingleFile(file)
  downloadedMap.value = {
    ...downloadedMap.value,
    [file.filename]: true,
  }
}

async function handleCopyFile(file) {
  try {
    await navigator.clipboard.writeText(file.content)
    copiedFile.value = file.filename
    setTimeout(() => {
      if (copiedFile.value === file.filename) copiedFile.value = ''
    }, 1800)
  } catch {
    // clipboard unavailable
  }
}

function handleDownloadZip() {
  const zipName = `pr${currentTask.value.id.replace('task-', '')}_${seed.value.toLowerCase()}.zip`
  downloadAsZip(generatedFiles.value, zipName)
  const nextMap = {}
  for (const f of generatedFiles.value) {
    nextMap[f.filename] = true
  }
  downloadedMap.value = nextMap
}
</script>

<template>
  <div class="m3-page">
    <!-- Material 3 Top App Bar -->
    <header class="top-bar">
      <div class="brand">
        <div class="brand-avatar" :class="{ spinning: isGenerating }" aria-hidden="true">
          <div class="brand-avatar-bg"></div>
          <span class="ms brand-avatar-icon">description</span>
        </div>
        <div class="brand-text">
          <h1 class="brand-title">InfQez</h1>
          <p class="brand-sub">рабочие файлы · 11 класс</p>
        </div>
      </div>
      <span class="tonal-chip">11-4</span>
    </header>

    <main class="m3-stack">
      <!-- Карточка 1: данные ученика -->
      <section class="m3-card">
        <div class="card-head">
          <span class="card-title">подпись работы</span>
          <span class="card-meta">необязательно</span>
        </div>

        <div class="input-row">
          <div class="m3-field field-grow">
            <label for="student-name" class="m3-label">имя и фамилия</label>
            <input
              id="student-name"
              v-model="studentName"
              type="text"
              autocomplete="name"
              placeholder="например, Василий Пупкин"
              class="m3-input"
            />
          </div>
          <div class="m3-field field-short">
            <label for="student-class" class="m3-label">класс</label>
            <input
              id="student-class"
              v-model="studentClass"
              type="text"
              maxlength="6"
              placeholder="11А"
              class="m3-input"
            />
          </div>
        </div>

        <Transition name="m3-expand">
          <div v-if="studentName.trim()" class="title-preview">
            <div class="title-preview-row">
              <span class="preview-tag">в &lt;title&gt;</span>
              <span class="preview-val">…: работа {{ effectiveGenitive }}</span>
              <button
                type="button"
                class="m3-text-btn"
                @click="editingGenitive = !editingGenitive"
              >
                <span class="ms" style="font-size: 16px">{{ editingGenitive ? 'check' : 'edit' }}</span>
                <span>{{ editingGenitive ? 'готово' : 'править' }}</span>
              </button>
            </div>
            <input
              v-if="editingGenitive"
              v-model="customGenitive"
              type="text"
              :placeholder="toGenitiveName(studentName)"
              class="m3-input m3-input-compact"
            />
          </div>
          <p v-else class="supporting-text">
            подставится в заголовок страницы и подвал — сохранится на твоём телефоне.
          </p>
        </Transition>
      </section>

      <!-- Карточка 2: выбор работы -->
      <section class="m3-card">
        <div class="card-head">
          <span class="card-title">практическая работа</span>
          <span class="card-meta">12 заданий</span>
        </div>

        <div class="m3-select-wrap">
          <select
            id="task-select"
            v-model="selectedTaskId"
            class="m3-select"
            aria-label="выбор практической работы"
          >
            <option v-for="task in TASKS" :key="task.id" :value="task.id">
              №{{ task.number }} · {{ lowFirst(task.title) }} ({{ task.expectedFiles.length }} {{ filesWord(task.expectedFiles.length) }})
            </option>
          </select>
          <span class="ms select-chevron" aria-hidden="true">expand_more</span>
        </div>

        <p class="supporting-text">{{ lowFirst(currentTask.subtitle) }}</p>
      </section>

      <!-- Карточка 3: генерация и файлы -->
      <section class="m3-card">
        <div class="card-head">
          <span class="card-title">уникальные файлы</span>

          <div v-if="hasGenerated && !isGenerating" class="variant-bar">
            <span class="seed-chip" :class="{ minted: justFinished }">
              #{{ seed }}
            </span>
            <button
              type="button"
              class="m3-tonal-pill"
              @click="runGenerationAnimation"
              title="сгенерировать другой вариант"
            >
              <span class="ms" style="font-size: 17px">refresh</span>
              <span>другой</span>
            </button>
          </div>
        </div>

        <Transition name="m3-fade" mode="out-in">
          <!-- Не сгенерировано -->
          <div v-if="!hasGenerated && !isGenerating" key="idle">
            <button
              type="button"
              class="m3-filled-btn"
              @click="runGenerationAnimation"
            >
              <span class="btn-left">
                <span class="ms">tune</span>
                <span>сгенерировать уникальный вариант</span>
              </span>
              <span class="btn-badge">
                {{ currentTask.expectedFiles.length }} {{ filesWord(currentTask.expectedFiles.length) }}
              </span>
            </button>
          </div>

          <!-- Анимация генерации (~1 сек) -->
          <div v-else-if="isGenerating" key="loading" class="m3-progress-panel" aria-live="polite">
            <div class="progress-head">
              <span class="ms spin-icon">progress_activity</span>
              <span class="progress-label">{{ genStageText }}</span>
              <span class="progress-num">{{ genProgress }}%</span>
            </div>
            <div class="m3-linear-track">
              <div class="m3-linear-indicator" :style="{ width: genProgress + '%' }"></div>
            </div>
          </div>

          <!-- Готовые файлы -->
          <div v-else key="ready" class="ready-wrap">
            <!-- Уникальные цвета CSS -->
            <div v-if="activeSwatches.length" class="swatch-strip">
              <span class="swatch-caption">
                <span class="ms" style="font-size: 18px">palette</span>
                <span>твои цвета CSS</span>
              </span>
              <div class="swatch-dots">
                <span
                  v-for="(hex, idx) in activeSwatches"
                  :key="idx"
                  class="swatch-dot"
                  :style="{ backgroundColor: hex }"
                  :title="hex"
                ></span>
              </div>
            </div>

            <!-- Сегментированный M3 Expressive список файлов -->
            <div class="m3-seg-list">
              <div
                v-for="(file, idx) in generatedFiles"
                :key="file.filename"
                class="m3-seg-item"
                :class="{
                  single: generatedFiles.length === 1,
                  first: generatedFiles.length > 1 && idx === 0,
                  last: generatedFiles.length > 1 && idx === generatedFiles.length - 1,
                  downloaded: downloadedMap[file.filename],
                }"
              >
                <div class="file-meta-col">
                  <span class="file-title">{{ file.filename }}</span>
                  <span class="file-sub">
                    {{ formatSize(file.sizeBytes) }} · {{ file.encoding.toUpperCase() }}
                  </span>
                </div>

                <div class="file-btn-group">
                  <button
                    type="button"
                    class="m3-icon-btn"
                    :class="{ done: copiedFile === file.filename }"
                    :title="copiedFile === file.filename ? 'скопировано' : 'скопировать код'"
                    @click="handleCopyFile(file)"
                  >
                    <span class="ms" :class="{ filled: copiedFile === file.filename }" style="font-size: 19px">
                      {{ copiedFile === file.filename ? 'done_all' : 'content_copy' }}
                    </span>
                  </button>

                  <button
                    type="button"
                    class="m3-dl-pill"
                    :class="{ done: downloadedMap[file.filename] }"
                    @click="handleDownloadFile(file)"
                  >
                    <span class="ms" :class="{ filled: downloadedMap[file.filename] }" style="font-size: 18px">
                      {{ downloadedMap[file.filename] ? 'check_circle' : 'download' }}
                    </span>
                    <span>{{ downloadedMap[file.filename] ? 'скачано' : 'скачать' }}</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Статус прогресса и .zip для многофайловых работ -->
            <div v-if="generatedFiles.length > 1" class="multi-bar">
              <span class="multi-status" :class="{ done: allDownloaded }">
                <template v-if="allDownloaded">
                  все файлы скачаны ({{ generatedFiles.length }}/{{ generatedFiles.length }})
                </template>
                <template v-else>
                  скачано {{ downloadedCount }} из {{ generatedFiles.length }}
                </template>
              </span>

              <button type="button" class="m3-text-btn" @click="handleDownloadZip">
                <span class="ms" style="font-size: 17px">folder_zip</span>
                <span>одним .zip</span>
              </button>
            </div>

            <!-- Подсказка папки -->
            <div class="folder-pill">
              <span class="ms" style="font-size: 18px">folder_open</span>
              <span>куда на ПК: {{ lowFirst(currentTask.folderHint) }}</span>
            </div>

            <!-- Предпросмотр кода с подсветкой Material You -->
            <div class="code-toggle-wrap">
              <button
                type="button"
                class="m3-text-btn"
                @click="showPreview = !showPreview"
              >
                <span class="ms" style="font-size: 18px">code</span>
                <span>{{ showPreview ? 'скрыть код' : 'посмотреть код' }}</span>
              </button>

              <Transition name="m3-expand">
                <div v-if="showPreview" class="code-panel">
                  <div v-if="generatedFiles.length > 1" class="code-tabs">
                    <button
                      v-for="(f, idx) in generatedFiles"
                      :key="f.filename"
                      type="button"
                      class="code-tab"
                      :class="{ active: idx === activePreviewIndex }"
                      @click="activePreviewIndex = idx"
                    >
                      {{ f.filename }}
                    </button>
                  </div>
                  <pre class="m3-code-box"><code v-html="highlightedPreview"></code></pre>
                </div>
              </Transition>
            </div>
          </div>
        </Transition>
      </section>

      <!-- Карточка 4: перенос на ПК через DropMeFiles + гайд -->
      <section class="m3-card" :class="{ 'card-ready': allDownloaded }">
        <div class="card-head">
          <span class="card-title">перенос на школьный ПК</span>
        </div>

        <ol class="transfer-steps">
          <li>сгенерируй и скачай файлы выше — они попадут в «Загрузки».</li>
          <li>открой <strong>DropMeFiles</strong> и загрузи их — получишь <strong>6-значный код</strong>.</li>
          <li>на ПК зайди на <kbd class="m3-kbd">dropmefiles.com</kbd> и скачай файлы по коду.</li>
        </ol>

        <a
          href="https://dropmefiles.com/"
          target="_blank"
          rel="noopener noreferrer"
          class="m3-transfer-btn"
          :class="{ primary: allDownloaded }"
        >
          <span>открыть DropMeFiles</span>
          <span class="ms" style="font-size: 19px">open_in_new</span>
        </a>

        <!-- Блок «Важно» с 6-шаговым гайдом -->
        <div class="guide-box">
          <div class="guide-head">
            <span class="ms" style="font-size: 19px">schedule</span>
            <span>важно: как правильно перенести файл</span>
          </div>

          <div class="guide-list">
            <div class="guide-item">
              <div class="guide-title">шаг 1. подготовь папку</div>
              <p class="guide-desc">
                в начале урока открой на компьютере свою папку с заданием. если по заданию нужно сделать новый файл (например, <kbd class="m3-kbd">style.css</kbd> или <kbd class="m3-kbd">script.js</kbd>), создай его прямо там, но оставь пустым.
              </p>
            </div>

            <div class="guide-item">
              <div class="guide-title">шаг 2. скачай готовый файл</div>
              <p class="guide-desc">
                скачай файл по ссылке с DropMeFiles. никуда его не переноси и не меняй свой файл — пусть скачанный просто лежит в папке «Загрузки».
              </p>
            </div>

            <div class="guide-item">
              <div class="guide-title">шаг 3. выжди время</div>
              <p class="guide-desc">
                подожди 15–20 минут, чтобы не спалиться.
              </p>
            </div>

            <div class="guide-item">
              <div class="guide-title">шаг 4. перенеси текст</div>
              <p class="guide-desc">
                открой скачанный файл из «Загрузок» через обычный Блокнот. нажми по очереди на клавиатуре:
              </p>
              <ol class="hotkey-list">
                <li><kbd class="m3-kbd">Ctrl + A</kbd> (выделится весь текст)</li>
                <li><kbd class="m3-kbd">Ctrl + C</kbd> (текст скопируется)</li>
              </ol>
            </div>

            <div class="guide-item">
              <div class="guide-title">шаг 5. вставь в свой файл</div>
              <p class="guide-desc">
                открой свой пустой файл в папке с заданием (через Блокнот или редактор кода) и нажми:
              </p>
              <ol class="hotkey-list">
                <li><kbd class="m3-kbd">Ctrl + A</kbd> (на случай, если там уже что-то написано)</li>
                <li><kbd class="m3-kbd">Ctrl + V</kbd> (вставится скопированный текст)</li>
                <li><kbd class="m3-kbd">Ctrl + S</kbd> (файл сохранится)</li>
              </ol>
            </div>

            <div class="guide-item">
              <div class="guide-title">шаг 6. замети следы</div>
              <p class="guide-desc">
                удали скачанный файл из папки «Загрузки».
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.m3-page {
  max-width: 500px;
  margin: 0 auto;
  padding: 18px 16px 40px;
  min-height: 100vh;
}

/* M3 Top App Bar */
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 4px 18px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-avatar {
  position: relative;
  width: 44px;
  height: 44px;
  color: var(--md-sys-color-on-primary-container);
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-avatar-bg {
  position: absolute;
  inset: 2px;
  border-radius: 14px;
  background: var(--md-sys-color-primary-container);
  will-change: transform, border-radius;
  animation: m3ExpressiveTurn 10s linear infinite;
}

.brand-avatar.spinning .brand-avatar-bg {
  animation-duration: 2.2s;
}

.brand-avatar-icon {
  position: relative;
  z-index: 1;
}

/* Material 3 Expressive stepped 90° rotation with spring settle & corner morph */
@keyframes m3ExpressiveTurn {
  0%, 15% {
    transform: rotate(0deg) scale(1);
    border-radius: 14px;
    animation-timing-function: cubic-bezier(0.34, 1.38, 0.64, 1);
  }
  20% {
    border-radius: 19px;
  }
  25%, 40% {
    transform: rotate(90deg) scale(1);
    border-radius: 14px;
    animation-timing-function: cubic-bezier(0.34, 1.38, 0.64, 1);
  }
  45% {
    border-radius: 19px;
  }
  50%, 65% {
    transform: rotate(180deg) scale(1);
    border-radius: 14px;
    animation-timing-function: cubic-bezier(0.34, 1.38, 0.64, 1);
  }
  70% {
    border-radius: 19px;
  }
  75%, 90% {
    transform: rotate(270deg) scale(1);
    border-radius: 14px;
    animation-timing-function: cubic-bezier(0.34, 1.38, 0.64, 1);
  }
  95% {
    border-radius: 19px;
  }
  100% {
    transform: rotate(360deg) scale(1);
    border-radius: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .brand-avatar-bg {
    animation: none;
  }
}

.brand-title {
  margin: 0;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.015em;
  color: var(--md-sys-color-on-surface);
  line-height: 1.15;
}

.brand-sub {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--md-sys-color-on-surface-variant);
}

.tonal-chip {
  font-family: 'Roboto Mono', monospace;
  font-size: 12px;
  font-weight: 500;
  color: var(--md-sys-color-on-secondary-container);
  background: var(--md-sys-color-secondary-container);
  padding: 6px 12px;
  border-radius: var(--md-sys-shape-full);
}

.m3-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* M3 Tonal Surface Card (no generic 1px border!) */
.m3-card {
  background: var(--md-sys-color-surface-container);
  border-radius: var(--md-sys-shape-xl);
  padding: 18px;
  transition: background-color 0.25s var(--md-sys-motion-standard);
}

.card-ready {
  background: color-mix(in srgb, var(--md-sys-color-surface-container) 92%, var(--md-sys-color-primary) 8%);
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.card-title {
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--md-sys-color-on-surface);
}

.card-meta {
  font-size: 12.5px;
  color: var(--md-sys-color-outline);
}

/* M3 Outlined Inputs */
.input-row {
  display: flex;
  gap: 10px;
}

.m3-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-grow {
  flex: 1 1 auto;
  min-width: 0;
}

.field-short {
  flex: 0 0 86px;
}

.m3-label {
  font-size: 12.5px;
  color: var(--md-sys-color-on-surface-variant);
  padding-left: 4px;
}

.m3-input,
.m3-select {
  width: 100%;
  height: 48px;
  background: var(--md-sys-color-surface-container-low);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-md);
  padding: 0 14px;
  font-size: 14.5px;
  color: var(--md-sys-color-on-surface);
  outline: none;
  transition: border-color 0.2s var(--md-sys-motion-standard),
    box-shadow 0.2s var(--md-sys-motion-standard),
    background-color 0.2s var(--md-sys-motion-standard);
}

.m3-input-compact {
  height: 40px;
  font-size: 13.5px;
  margin-top: 8px;
}

.m3-input::placeholder {
  color: var(--md-sys-color-outline);
}

.m3-input:focus,
.m3-select:focus {
  border-color: var(--md-sys-color-primary);
  box-shadow: 0 0 0 1px var(--md-sys-color-primary);
  background: var(--md-sys-color-surface-container-lowest);
}

.supporting-text {
  margin: 10px 4px 0;
  font-size: 13px;
  color: var(--md-sys-color-on-surface-variant);
}

/* Live <title> preview chip */
.title-preview {
  margin-top: 12px;
  padding: 10px 12px;
  background: var(--md-sys-color-surface-container-high);
  border-radius: var(--md-sys-shape-md);
}

.title-preview-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.preview-tag {
  font-family: 'Roboto Mono', monospace;
  font-size: 11.5px;
  color: var(--md-sys-color-primary);
  background: rgba(168, 199, 250, 0.12);
  padding: 2px 7px;
  border-radius: var(--md-sys-shape-xs);
}

.preview-val {
  font-size: 13px;
  color: var(--md-sys-color-on-surface);
}

/* M3 Select */
.m3-select-wrap {
  position: relative;
}

.m3-select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 40px;
  cursor: pointer;
}

.select-chevron {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--md-sys-color-on-surface-variant);
  pointer-events: none;
}

/* Variant controls */
.variant-bar {
  display: flex;
  align-items: center;
  gap: 8px;
}

.seed-chip {
  font-family: 'Roboto Mono', monospace;
  font-size: 12px;
  color: var(--md-sys-color-on-surface-variant);
  background: var(--md-sys-color-surface-container-high);
  padding: 5px 10px;
  border-radius: var(--md-sys-shape-full);
  transition: background-color 0.3s var(--md-sys-motion-emphasized),
    color 0.3s var(--md-sys-motion-emphasized);
}

.seed-chip.minted {
  background: var(--md-sys-color-tertiary-container);
  color: var(--md-sys-color-on-tertiary-container);
}

/* M3 Buttons (Expressive Pill -> Soft Square Morph on press) */
.m3-filled-btn {
  width: 100%;
  min-height: 52px;
  padding: 12px 20px;
  background: var(--md-sys-color-primary);
  color: var(--md-sys-color-on-primary);
  border: none;
  border-radius: var(--md-sys-shape-full);
  font-size: 14.5px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;
  transition: border-radius 0.22s var(--md-sys-motion-emphasized),
    transform 0.18s var(--md-sys-motion-emphasized),
    filter 0.18s ease;
}

.m3-filled-btn:hover {
  filter: brightness(1.05);
}

.m3-filled-btn:active {
  border-radius: 16px;
  transform: scale(0.985);
}

.btn-left {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.btn-badge {
  font-size: 12.5px;
  background: rgba(6, 46, 111, 0.14);
  padding: 3px 10px;
  border-radius: var(--md-sys-shape-full);
}

.m3-tonal-pill {
  height: 32px;
  padding: 0 12px 0 10px;
  background: var(--md-sys-color-secondary-container);
  color: var(--md-sys-color-on-secondary-container);
  border: none;
  border-radius: var(--md-sys-shape-full);
  font-size: 12.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  transition: border-radius 0.2s var(--md-sys-motion-emphasized),
    filter 0.15s ease;
}

.m3-tonal-pill:hover {
  filter: brightness(1.1);
}

.m3-tonal-pill:active {
  border-radius: 10px;
}

.m3-text-btn {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: none;
  border: none;
  padding: 4px 8px;
  border-radius: var(--md-sys-shape-full);
  font-size: 13px;
  font-weight: 500;
  color: var(--md-sys-color-primary);
  cursor: pointer;
  transition: background-color 0.18s ease;
}

.m3-text-btn:hover {
  background: rgba(168, 199, 250, 0.1);
}

/* M3 Linear Progress Panel */
.m3-progress-panel {
  padding: 18px 16px;
  background: var(--md-sys-color-surface-container-high);
  border-radius: var(--md-sys-shape-lg);
}

.progress-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.spin-icon {
  color: var(--md-sys-color-primary);
  font-size: 20px;
  animation: m3Spin 0.9s linear infinite;
}

.progress-label {
  flex: 1 1 auto;
  font-size: 13.5px;
  color: var(--md-sys-color-on-surface);
}

.progress-num {
  font-family: 'Roboto Mono', monospace;
  font-size: 12.5px;
  color: var(--md-sys-color-primary);
}

.m3-linear-track {
  width: 100%;
  height: 6px;
  background: var(--md-sys-color-surface-container-highest);
  border-radius: var(--md-sys-shape-full);
  overflow: hidden;
}

.m3-linear-indicator {
  height: 100%;
  background: var(--md-sys-color-primary);
  border-radius: var(--md-sys-shape-full);
  transition: width 0.36s var(--md-sys-motion-emphasized-decel);
}

/* Swatches Strip */
.swatch-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  margin-bottom: 10px;
  background: var(--md-sys-color-surface-container-high);
  border-radius: var(--md-sys-shape-lg);
}

.swatch-caption {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--md-sys-color-on-surface-variant);
}

.swatch-dots {
  display: flex;
  align-items: center;
  gap: 7px;
}

.swatch-dot {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.22);
}

/* M3 Expressive Segmented List */
.m3-seg-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.m3-seg-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 12px 12px 16px;
  background: var(--md-sys-color-surface-container-high);
  border-radius: var(--md-sys-shape-xs);
  transition: background-color 0.25s var(--md-sys-motion-standard);
}

.m3-seg-item.single {
  border-radius: 20px;
}

.m3-seg-item.first {
  border-radius: 20px 20px 6px 6px;
}

.m3-seg-item.last {
  border-radius: 6px 6px 20px 20px;
}

.m3-seg-item.downloaded {
  background: color-mix(
    in srgb,
    var(--md-sys-color-surface-container-high) 82%,
    var(--md-sys-color-tertiary-container) 18%
  );
}

.file-meta-col {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.file-title {
  font-family: 'Roboto Mono', monospace;
  font-size: 14px;
  font-weight: 500;
  color: var(--md-sys-color-on-surface);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-sub {
  font-size: 12px;
  color: var(--md-sys-color-on-surface-variant);
  margin-top: 2px;
}

.file-btn-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.m3-icon-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: var(--md-sys-color-surface-container-highest);
  color: var(--md-sys-color-on-surface-variant);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease,
    color 0.2s ease,
    border-radius 0.2s var(--md-sys-motion-emphasized),
    transform 0.15s ease;
}

.m3-icon-btn:hover {
  background: #3B3F49;
  color: var(--md-sys-color-on-surface);
}

.m3-icon-btn:active {
  border-radius: 12px;
  transform: scale(0.95);
}

.m3-icon-btn.done {
  background: var(--md-sys-color-tertiary-container);
  color: var(--md-sys-color-on-tertiary-container);
}

.m3-dl-pill {
  height: 40px;
  min-width: 108px;
  padding: 0 16px 0 13px;
  border: none;
  border-radius: var(--md-sys-shape-full);
  background: var(--md-sys-color-primary);
  color: var(--md-sys-color-on-primary);
  font-size: 13.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: background-color 0.24s var(--md-sys-motion-emphasized),
    color 0.24s var(--md-sys-motion-emphasized),
    border-radius 0.2s var(--md-sys-motion-emphasized),
    transform 0.15s ease;
}

.m3-dl-pill:hover {
  filter: brightness(1.06);
}

.m3-dl-pill:active {
  border-radius: 13px;
  transform: scale(0.97);
}

.m3-dl-pill.done {
  background: var(--md-sys-color-tertiary-container);
  color: var(--md-sys-color-on-tertiary-container);
}

.multi-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  padding: 0 4px;
}

.multi-status {
  font-size: 12.5px;
  color: var(--md-sys-color-on-surface-variant);
}

.multi-status.done {
  color: var(--md-sys-color-tertiary);
}

.folder-pill {
  margin-top: 12px;
  padding: 10px 14px;
  background: var(--md-sys-color-surface-container-low);
  border-radius: var(--md-sys-shape-md);
  font-size: 13px;
  color: var(--md-sys-color-on-surface-variant);
  display: flex;
  align-items: flex-start;
  gap: 9px;
}

.code-toggle-wrap {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.code-toggle-wrap > .m3-text-btn {
  margin-left: -4px;
}

.code-panel {
  width: 100%;
  margin-top: 8px;
}

.code-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}

.code-tab {
  font-family: 'Roboto Mono', monospace;
  font-size: 12px;
  padding: 6px 12px;
  border-radius: var(--md-sys-shape-full);
  border: none;
  background: var(--md-sys-color-surface-container-high);
  color: var(--md-sys-color-on-surface-variant);
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.code-tab.active {
  background: var(--md-sys-color-primary-container);
  color: var(--md-sys-color-on-primary-container);
}

.m3-code-box {
  margin: 0;
  padding: 14px;
  background: var(--md-sys-color-surface-container-lowest);
  border-radius: var(--md-sys-shape-lg);
  font-family: 'Roboto Mono', monospace;
  font-size: 12px;
  line-height: 1.55;
  color: var(--md-sys-color-on-surface);
  max-height: 260px;
  overflow: auto;
  white-space: pre;
}

/* Transfer & 6-step Guide */
.transfer-steps {
  margin: 0 0 14px;
  padding-left: 19px;
  font-size: 13.5px;
  color: var(--md-sys-color-on-surface-variant);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.transfer-steps strong {
  color: var(--md-sys-color-on-surface);
  font-weight: 500;
}

.m3-transfer-btn {
  width: 100%;
  height: 48px;
  border-radius: var(--md-sys-shape-full);
  background: var(--md-sys-color-secondary-container);
  color: var(--md-sys-color-on-secondary-container);
  font-size: 14.5px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background-color 0.25s var(--md-sys-motion-emphasized),
    color 0.25s var(--md-sys-motion-emphasized),
    border-radius 0.2s var(--md-sys-motion-emphasized),
    transform 0.15s ease;
}

.m3-transfer-btn:hover {
  filter: brightness(1.08);
}

.m3-transfer-btn:active {
  border-radius: 16px;
  transform: scale(0.985);
}

.m3-transfer-btn.primary {
  background: var(--md-sys-color-primary);
  color: var(--md-sys-color-on-primary);
}

.guide-box {
  margin-top: 14px;
  padding: 16px;
  background: var(--md-sys-color-surface-container-high);
  border-radius: 20px;
}

.guide-head {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--md-sys-color-primary);
  margin-bottom: 12px;
}

.guide-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.guide-title {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--md-sys-color-on-surface);
  margin-bottom: 3px;
}

.guide-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--md-sys-color-on-surface-variant);
}

.hotkey-list {
  margin: 6px 0 0;
  padding-left: 18px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--md-sys-color-on-surface-variant);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.m3-kbd {
  font-family: 'Roboto Mono', monospace;
  font-size: 12px;
  color: var(--md-sys-color-on-secondary-container);
  background: var(--md-sys-color-surface-container-highest);
  padding: 2px 7px;
  border-radius: var(--md-sys-shape-xs);
}

/* M3 Expressive Vue Transitions */
.m3-fade-enter-active,
.m3-fade-leave-active {
  transition: opacity 0.24s var(--md-sys-motion-emphasized),
    transform 0.28s var(--md-sys-motion-emphasized-decel);
}

.m3-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.m3-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.m3-expand-enter-active,
.m3-expand-leave-active {
  transition: opacity 0.22s var(--md-sys-motion-emphasized),
    transform 0.24s var(--md-sys-motion-emphasized-decel);
}

.m3-expand-enter-from,
.m3-expand-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@keyframes m3Spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
