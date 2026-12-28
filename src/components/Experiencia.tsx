import { useRef, type CSSProperties } from 'react'
import { useRecorrido } from '../hooks/useAnimaciones'
import { useTextos } from '../i18n'

export function Experiencia() {
  const { t } = useTextos()
  const recorrido = useRef<HTMLOListElement>(null)
  useRecorrido(recorrido)

  return (
    <section className="a band" id="experiencia">
      <div className="row">
        <div>
          <h2 data-entra>{t.experiencia.titulo}</h2>
          <ol className="ruta trayectoria" ref={recorrido}>
            {t.experiencia.lista.map(({ titulo, lugar, fechas, detalle }) => (
              <li key={titulo}>
                <h3>{titulo}</h3>
                <p>{lugar}</p>
                <p>{fechas}</p>
                {detalle && <p className="detalle">{detalle}</p>}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 data-entra>{t.aptitudes.titulo}</h2>
          <dl className="tech">
            {t.aptitudes.lista.map(({ area, lista }) => (
              <div key={area} data-entra="grupo">
                <dt>{area}</dt>
                <dd>
                  <ul className="fichas">
                    {lista.map((nombre, i) => (
                      <li key={nombre} style={{ '--i': i } as CSSProperties}>
                        {nombre}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
