import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './estilos.css'

const raiz = document.getElementById('root')!
const idioma = document.documentElement.lang === 'en' ? 'en' : 'es'

createRoot(raiz).render(
  <StrictMode>
    <App idioma={idioma} casoId={raiz.dataset.caso} />
  </StrictMode>,
)
