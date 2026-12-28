import { Contacto } from './components/Contacto'
import { Navegacion } from './components/Navegacion'
import { IdiomaContext, textos } from './i18n'
import type { Idioma } from './i18n/tipos'
import { Inicio } from './pages/Inicio'
import { PaginaCaso } from './pages/PaginaCaso'

export function App({ idioma, casoId }: { idioma: Idioma; casoId?: string }) {
  const { casos } = textos[idioma]
  const indice = casos.findIndex((caso) => caso.id === casoId)
  const caso = casos[indice]

  return (
    <IdiomaContext value={idioma}>
      <Navegacion casoId={caso?.id} />
      {caso ? <PaginaCaso key={caso.id} caso={caso} siguiente={casos[(indice + 1) % casos.length]} /> : <Inicio />}
      <Contacto />
    </IdiomaContext>
  )
}
