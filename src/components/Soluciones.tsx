import { useRef } from 'react'
import { casos } from '../data/casos'
import { urlCaso } from '../enlaces'
import { useRecorrido } from '../hooks/useAnimaciones'

export function Soluciones() {
  const recorrido = useRef<HTMLOListElement>(null)
  const actual = useRecorrido(recorrido)

  return (
    <main className="a band" id="casos">
      <h2 data-entra>Problemas que ayudé a resolver</h2>
      <div className="hitos">
        {/* En pantallas anchas, la ilustración queda fija y cambia con el hito que se está leyendo. */}
        <div className="escena" aria-hidden="true">
          {casos.map(({ id, Ilustracion }, i) => (
            <div key={id} data-viva={i === actual || undefined}>
              <Ilustracion />
            </div>
          ))}
        </div>
        <ol className="ruta" ref={recorrido}>
          {casos.map(({ id, contexto, titulo, resumen, Ilustracion }, i) => (
            <li key={id} data-actual={i === actual || undefined}>
              <a href={urlCaso(id)}>
                <Ilustracion />
                <p className="where">{contexto}</p>
                <h3>{titulo}</h3>
                <p>{resumen}</p>
                <b>Ver cómo lo resolví</b>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <p className="note">
        Las ilustraciones son esquemas propios. No muestran pantallas reales ni información de los clientes.
      </p>
    </main>
  )
}
