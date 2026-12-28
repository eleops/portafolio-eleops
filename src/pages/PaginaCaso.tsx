import { useRef } from 'react'
import { ilustraciones } from '../components/Ilustraciones'
import { urlCaso, urlInicio } from '../enlaces'
import { useRecorrido } from '../hooks/useAnimaciones'
import { useTextos } from '../i18n'
import type { Caso } from '../i18n/tipos'

export function PaginaCaso({ caso, siguiente }: { caso: Caso; siguiente: Caso }) {
  const { contexto, titulo, resumen, pasos } = caso
  const Ilustracion = ilustraciones[caso.id]
  const { idioma, t } = useTextos()
  const recorrido = useRef<HTMLDivElement>(null)
  useRecorrido(recorrido)

  return (
    <>
      <header className="top band">
        <a href={urlInicio(idioma, 'casos')}>{t.caso.volver}</a>
        <p className="where">{contexto}</p>
        <h1>{titulo}</h1>
        <p>{resumen}</p>
      </header>
      <main className="a band story">
        <div className="fija" data-viva>
          <Ilustracion />
          <p className="note">{t.caso.nota}</p>
        </div>
        <div className="steps ruta" ref={recorrido}>
          {pasos.map((paso) => (
            <section key={paso.titulo}>
              <h2>{paso.titulo}</h2>
              <p>{paso.texto}</p>
              {paso.puntos && (
                <ul className="puntos">
                  {paso.puntos.map((punto) => {
                    const [nombre, ...resto] = punto.split(': ')
                    return (
                      <li key={nombre}>
                        <b>{nombre}:</b> {resto.join(': ')}
                      </li>
                    )
                  })}
                </ul>
              )}
            </section>
          ))}
        </div>
      </main>
      <div className="next band">
        <a href={urlCaso(idioma, siguiente.id)}>
          {t.caso.siguiente}: {siguiente.titulo}
        </a>
      </div>
    </>
  )
}
