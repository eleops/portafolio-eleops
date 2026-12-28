import { globSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Una página HTML por caso e idioma, para que cada una tenga su propia dirección y vista previa en LinkedIn.
const paginas = globSync(['index.html', 'casos/*/index.html', 'en/**/index.html'])

export default defineConfig({
  base: '/portafolio-eleops/',
  plugins: [react()],
  build: { rollupOptions: { input: paginas } },
})
