import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Fixed port: the date fields are kept in the browser per address, so a new port would start empty.
const server = { port: 4317, strictPort: true }

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  server,
  preview: server,
})
