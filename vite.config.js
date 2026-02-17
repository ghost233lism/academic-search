import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: process.env.NODE_ENV === 'production'
    ? '/academic-search/' // gh-pages 发布到 ghost233lism.github.io/academic-search/
    : '/'
})