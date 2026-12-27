import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Navegacion } from './components/Navegacion'
import { Contacto } from './components/Contacto'
import { casos } from './data/casos'
import { Inicio } from './pages/Inicio'
import { PaginaCaso } from './pages/PaginaCaso'
import './estilos.css'

const raiz = document.getElementById('root')!
const indice = casos.findIndex((caso) => caso.id === raiz.dataset.caso)

createRoot(raiz).render(
  <StrictMode>
    <Navegacion />
    {indice >= 0 ? <PaginaCaso caso={casos[indice]} siguiente={casos[(indice + 1) % casos.length]} /> : <Inicio />}
    <Contacto />
  </StrictMode>,
)
