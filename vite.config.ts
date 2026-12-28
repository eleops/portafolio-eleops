import { globSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const base = '/portafolio-eleops/'
const sitio = `https://eleops.github.io${base}`

// Una página HTML por caso e idioma, para que cada una tenga su propia dirección y vista previa en LinkedIn.
const paginas = globSync(['index.html', 'casos/*/index.html', 'en/**/index.html'])

/** Agrega a cada página su dirección y su imagen de public/vista-previa/<idioma>/<slug>.png. */
const vistaPrevia: Plugin = {
  name: 'vista-previa',
  transformIndexHtml(_html, { path }) {
    const ruta = path.replace(/^\/|index\.html$/g, '')
    const idioma = ruta.startsWith('en/') ? 'en' : 'es'
    const slug = ruta.match(/^(?:casos|en\/solutions)\/([^/]+)/)?.[1] ?? 'inicio'
    const metas = {
      'og:url': sitio + ruta,
      'og:image': `${sitio}vista-previa/${idioma}/${slug}.png`,
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:locale': idioma === 'en' ? 'en_US' : 'es_EC',
    }
    return Object.entries(metas).map(([property, content]) => ({ tag: 'meta', attrs: { property, content } }))
  },
}

export default defineConfig({
  base,
  plugins: [react(), vistaPrevia],
  build: { rollupOptions: { input: paginas } },
})
