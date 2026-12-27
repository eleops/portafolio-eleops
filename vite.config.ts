import { readdirSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Una página HTML por caso, para que cada una tenga su propia dirección y vista previa en LinkedIn.
const casos = Object.fromEntries(readdirSync('casos').map((id) => [id, `casos/${id}/index.html`]))

export default defineConfig({
  base: '/portafolio-eleops/',
  plugins: [react()],
  build: { rollupOptions: { input: { inicio: 'index.html', ...casos } } },
})
