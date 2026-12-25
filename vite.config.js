import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // Rutas relativas: el mismo build funciona en GitHub Pages
  // (/Portfolio-Personal/) y en la raíz de un dominio (Vercel).
  base: './',
  plugins: [vue()],
})
