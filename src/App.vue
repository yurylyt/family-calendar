<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { DateTime } from 'luxon'
import MonthPage from './components/MonthPage.vue'
import { EXTRA_DATES, HOLIDAY_DATES, OUR_DATES, RELATIVE_DATES, YEAR } from './constants'
import { eventsFor, parseLines, type EventKind } from './events'

function storedText(key: string, initial: string) {
  const text = ref(localStorage.getItem(key) ?? initial)
  watch(text, value => localStorage.setItem(key, value))
  return text
}

const fields = ([
  ['holiday', 'Свята', HOLIDAY_DATES],
  ['ours', 'Наші', OUR_DATES],
  ['relative', 'Родичі', RELATIVE_DATES],
  ['extra', 'Додаткові', EXTRA_DATES],
] as [EventKind, string, string][]).map(([kind, title, initial]) => ({ kind, title, text: storedText(`dates-${kind}`, initial) }))

const labelSize = storedText('label-size', '22')

const parsed = computed(() => fields.map(field => parseLines(field.text.value, field.kind)))
const events = computed(() => eventsFor(YEAR, parsed.value.flatMap(p => p.entries)))

const months = Array.from({ length: 12 }, (_, i) => DateTime.local(YEAR, i + 1, 1))
const print = () => window.print()
</script>

<template>
  <div class="toolbar">
    <div class="fields">
      <label v-for="(field, f) in fields" :key="field.kind" class="field">
        <span class="caption">{{ field.title }}</span>
        <textarea v-model="field.text.value" rows="12" spellcheck="false"></textarea>
        <span v-for="(line, i) in parsed[f].invalid" :key="i" class="invalid">Не розпізнано: {{ line }}</span>
      </label>
    </div>
    <div class="footer">
      <p>
        Один рядок — одна дата: <code>дд.мм підпис</code>. З роком (<code>дд.мм.рррр підпис</code>) у календарі
        буде число років. Рухомі свята — датою {{ YEAR }} року.
      </p>
      <label class="size">
        Розмір підписів
        <input v-model="labelSize" type="range" min="10" max="24" step="1">
        <span class="size-value">{{ labelSize }} px</span>
      </label>
      <button class="print-button" @click="print">Друк / PDF</button>
    </div>
  </div>
  <div :style="{ '--label-size': `${labelSize}px` }">
    <MonthPage v-for="month in months" :key="month.month" :month="month" :events="events" />
  </div>
</template>

<style scoped>
@reference "tailwindcss";

.toolbar {
  @apply flex flex-col gap-4 mx-auto my-8 p-6 bg-white rounded-lg shadow-sm max-w-[1270px] print:hidden;
}

.fields {
  @apply grid grid-cols-4 gap-4;
}

.field {
  @apply flex flex-col gap-2;
}

.caption {
  @apply font-bold;
}

textarea {
  @apply p-3 border border-neutral-300 rounded-md font-mono text-sm resize-y;
}

.invalid {
  @apply text-sm text-red-700;
}

.footer {
  @apply flex items-center justify-between gap-6 text-sm text-neutral-600;
}

.size {
  @apply flex items-center gap-2 shrink-0 font-bold text-neutral-800;
}

.size-value {
  @apply w-12 font-normal tabular-nums;
}

.print-button {
  @apply shrink-0 px-4 py-2 rounded-md bg-black text-white cursor-pointer;
}
</style>
