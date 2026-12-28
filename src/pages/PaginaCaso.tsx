import type { Caso } from '../data/casos'
import { urlCaso, urlInicio } from '../enlaces'

export function PaginaCaso({ caso, siguiente }: { caso: Caso; siguiente: Caso }) {
  const { contexto, titulo, resumen, Ilustracion, pasos } = caso

  return (
    <>
      <header className="top band">
        <a href={urlInicio('casos')}>Todas las soluciones</a>
        <p className="where">{contexto}</p>
        <h1>{titulo}</h1>
        <p>{resumen}</p>
      </header>
      <main className="a band story">
        <div>
          <Ilustracion />
          <p className="note">
            El código es privado por confidencialidad. Aquí explico el problema, mis decisiones y el resultado. La
            ilustración es un esquema propio.
          </p>
        </div>
        <div className="steps">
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
        <a href={urlCaso(siguiente.id)}>Siguiente: {siguiente.titulo}</a>
      </div>
    </>
  )
}
