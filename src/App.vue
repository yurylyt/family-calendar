<script setup lang="ts">
import { DateTime } from 'luxon'
import MonthPage from './components/MonthPage.vue'
import { YEAR } from './constants'

const months = Array.from({ length: 12 }, (_, i) => DateTime.local(YEAR, i + 1, 1))
const print = () => window.print()
</script>

<template>
  <div class="toolbar">
    <button class="print-button" @click="print">Print / Save as PDF</button>
  </div>
  <MonthPage v-for="month in months" :key="month.month" :month="month" />
</template>

<style scoped>
@reference "tailwindcss";

.toolbar {
  @apply flex justify-center p-8 print:hidden;
}

.print-button {
  @apply px-4 py-2 rounded-md bg-black text-white cursor-pointer;
}
</style>
