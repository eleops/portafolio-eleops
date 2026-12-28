import { useRef } from 'react'
import { urlCaso } from '../enlaces'
import { useRecorrido } from '../hooks/useAnimaciones'
import { useTextos } from '../i18n'
import { ilustraciones } from './Ilustraciones'

export function Soluciones() {
  const { idioma, t } = useTextos()
  const recorrido = useRef<HTMLOListElement>(null)
  const actual = useRecorrido(recorrido)

  return (
    <main className="a band" id="casos">
      <h2 data-entra>{t.soluciones.titulo}</h2>
      <div className="hitos">
        {/* En pantallas anchas, la ilustración queda fija y cambia con el hito que se está leyendo. */}
        <div className="escena" aria-hidden="true">
          {t.casos.map(({ id }, i) => {
            const Ilustracion = ilustraciones[id]
            return (
              <div key={id} data-viva={i === actual || undefined}>
                <Ilustracion />
              </div>
            )
          })}
        </div>
        <ol className="ruta" ref={recorrido}>
          {t.casos.map(({ id, contexto, titulo, resumen }, i) => {
            const Ilustracion = ilustraciones[id]
            return (
              <li key={id} data-actual={i === actual || undefined}>
                <a href={urlCaso(idioma, id)}>
                  <Ilustracion />
                  <p className="where">{contexto}</p>
                  <h3>{titulo}</h3>
                  <p>{resumen}</p>
                  <b>{t.soluciones.ver}</b>
                </a>
              </li>
            )
          })}
        </ol>
      </div>
      <p className="note">{t.soluciones.nota}</p>
    </main>
  )
}
