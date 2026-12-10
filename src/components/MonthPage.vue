<script setup lang="ts">
import { computed } from 'vue'
import { DateTime } from 'luxon'
import { FAMILY, LOCALE } from '../constants'

const props = defineProps<{ month: DateTime }>()

const title = computed(() => props.month.setLocale(LOCALE).toFormat('LLLL yyyy'))

// 2021-01-04 is a Monday.
const weekdays = Array.from({ length: 7 }, (_, i) =>
  DateTime.local(2021, 1, 4 + i).setLocale(LOCALE).toFormat('ccc'))

const weeks = computed(() => {
  const days: (number | null)[] = [
    ...Array(props.month.weekday - 1).fill(null),
    ...Array.from({ length: props.month.daysInMonth! }, (_, i) => i + 1),
  ]
  while (days.length % 7) days.push(null)
  return Array.from({ length: days.length / 7 }, (_, w) => days.slice(w * 7, w * 7 + 7))
})
</script>

<template>
  <section class="page">
    <h2 class="title">{{ title }}</h2>
    <div class="row">
      <div></div>
      <div class="weekday" v-for="weekday in weekdays" :key="weekday">{{ weekday }}</div>
    </div>
    <div class="row weeks">
      <template v-for="(week, w) in weeks" :key="w">
        <div class="day">
          <div class="day-part name" v-for="name in FAMILY" :key="name">{{ name }}</div>
        </div>
        <div v-for="(day, d) in week" :key="d" class="day" :class="{ 'disabled-day': !day }">
          <div class="day-part" v-for="name in FAMILY" :key="name"></div>
          <div class="date">{{ day }}</div>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
@reference "tailwindcss";

.page {
  @apply flex flex-col bg-white;
  width: 420mm;
  height: 297mm;
  padding: 10mm;
  overflow: hidden;
}

.page + .page {
  break-before: page;
}

@media screen {
  .page {
    @apply mx-auto mb-12 shadow-lg;
    zoom: 0.8;
  }
}

.title {
  @apply text-4xl text-center capitalize pb-4;
}

.row {
  @apply grid [grid-template-columns:5rem_repeat(7,1fr)];
}

.weeks {
  @apply grow border-b-4 [grid-auto-rows:1fr];
}

.weekday {
  @apply text-center py-2 text-4xl capitalize;
}

.day {
  @apply relative text-center border-r-3 border-t-3 flex flex-col;
}

.disabled-day {
  @apply border-r-gray-400;
}

.day-part {
  @apply flex-1 border-b border-dotted items-center justify-center flex;
}

.day-part:last-child {
  @apply border-transparent;
}

.date {
  @apply absolute bottom-0 right-0 pr-2 text-4xl;
}

.name {
  @apply text-xl font-bold;
}
</style>
