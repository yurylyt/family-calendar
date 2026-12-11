<script setup lang="ts">
import { computed } from 'vue'
import { DateTime } from 'luxon'
import { FAMILY, LOCALE } from '../constants'
import type { CalendarEvent } from '../events'

const props = defineProps<{ month: DateTime; events: Map<string, CalendarEvent[]> }>()

interface Day {
  number: number
  red: boolean
  ours: boolean
  events: CalendarEvent[]
}

const monthName = computed(() => props.month.setLocale(LOCALE).toFormat('LLLL'))

// 2021-01-04 is a Monday.
const weekdays = Array.from({ length: 7 }, (_, i) =>
  DateTime.local(2021, 1, 4 + i).setLocale(LOCALE).toFormat('ccc'))

const weeks = computed(() => {
  const days: (Day | null)[] = Array(props.month.weekday - 1).fill(null)
  for (let date = props.month; date.hasSame(props.month, 'month'); date = date.plus({ days: 1 })) {
    const dayEvents = props.events.get(date.toISODate()!) ?? []
    days.push({
      number: date.day,
      red: date.weekday === 7 || dayEvents.some(e => e.kind === 'holiday'),
      ours: dayEvents.some(e => e.kind === 'ours'),
      events: dayEvents,
    })
  }
  while (days.length % 7) days.push(null)
  return Array.from({ length: days.length / 7 }, (_, w) => days.slice(w * 7, w * 7 + 7))
})
</script>

<template>
  <section class="page">
    <h2 class="title">{{ monthName }} <span class="year">{{ month.year }}</span></h2>
    <div class="row weekdays">
      <div class="names"></div>
      <div v-for="(weekday, i) in weekdays" :key="weekday" class="weekday" :class="{ red: i === 6 }">
        {{ weekday }}
      </div>
    </div>
    <div class="weeks">
      <div v-for="(week, w) in weeks" :key="w" class="row week">
        <div class="names">
          <div v-for="name in FAMILY" :key="name" class="line">{{ name }}</div>
        </div>
        <div v-for="(day, d) in week" :key="d" class="day">
          <div v-for="name in FAMILY" :key="name" class="line"></div>
          <template v-if="day">
            <div v-if="day.events.length" class="labels">
              <div v-for="event in day.events" :key="event.label" :class="event.kind">{{ event.label }}</div>
            </div>
            <div class="date" :class="{ red: day.red, ours: day.ours }">
              {{ day.number }}
              <!-- An open oval that looks drawn with a pen: its ends miss each other. -->
              <svg v-if="day.ours" class="pen" viewBox="0 0 120 90" preserveAspectRatio="none">
                <path d="M80 18C56 8 12 15 8 45C5 73 38 86 68 83C98 80 117 62 113 40C109 18 88 5 56 7" />
              </svg>
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page {
  width: 420mm;
  height: 297mm;
  box-sizing: border-box;
  padding: 48px 48px 20px;
  display: flex;
  flex-direction: column;
  background: #fff;
  color: #111;
  overflow: hidden;
}

.page + .page {
  break-before: page;
}

@media screen {
  .page {
    margin: 0 auto 48px;
    box-shadow: 0 4px 16px rgb(0 0 0 / 0.12);
    zoom: 0.8;
  }
}

.red {
  color: #c62828;
}

.title {
  margin: 0 0 10px;
  font-size: 58px;
  line-height: 76px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.year {
  margin-left: 6px;
  font-weight: 300;
  color: #9a9a9a;
}

.row {
  display: flex;
}

.names {
  width: 28px;
  flex: none;
  display: flex;
  flex-direction: column;
}

.weekdays {
  height: 56px;
  align-items: flex-end;
  padding-bottom: 8px;
  box-sizing: border-box;
  font-size: 36px;
  line-height: 1;
  font-weight: 400;
}

.weekday {
  flex: 1 1 0;
  padding-right: 10px;
  text-align: right;
  text-transform: capitalize;
}

.weekday:not(.red) {
  color: #222;
}

.weeks {
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-top: 2px solid #111;
}

.week {
  flex: 1 1 0;
  min-height: 0;
  border-bottom: 2px solid #111;
}

.line {
  flex: 1 1 0;
  display: flex;
  align-items: center;
}

.line + .line {
  border-top: 2px solid #ccc;
}

.names .line {
  font-size: 22px;
  font-weight: 700;
  color: #767676;
}

.day {
  flex: 1 1 0;
  min-width: 0;
  position: relative;
  display: flex;
  flex-direction: column;
}

/* A 1.5px border is rounded down to 1px, so the vertical line is a scaled 2px strip. */
.day::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 2px;
  background: #111;
  transform: scaleX(0.75);
  transform-origin: left;
}

.labels {
  position: absolute;
  top: 3px;
  right: 8px;
  left: 8px;
  text-align: right;
  font-size: var(--label-size, 22px);
  line-height: 1.1;
  font-weight: 700;
  color: #111;
}

.labels .holiday,
.labels .ours {
  color: #c62828;
}

.labels .extra {
  font-weight: 400;
  color: #767676;
}

.date {
  position: absolute;
  right: 10px;
  bottom: 6px;
  font-size: 36px;
  line-height: 1;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.date.ours {
  right: 22px;
  bottom: 8px;
  color: #c62828;
}

.pen {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 64px;
  height: 50px;
  overflow: visible;
  transform: translate(-50%, -50%) rotate(-7deg);
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5px;
  stroke-linecap: round;
}

.pen path {
  vector-effect: non-scaling-stroke;
}
</style>
