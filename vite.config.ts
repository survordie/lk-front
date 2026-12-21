import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Относительный базовый путь: сборка работает и на GitHub Pages
  // (https://user.github.io/repo/), и локально на файлах.
  base: './',
  plugins: [vue()],
})