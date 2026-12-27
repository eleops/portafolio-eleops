import type { Caso } from '../data/casos'
import { urlCaso, urlInicio } from '../enlaces'

export function PaginaCaso({ caso, siguiente }: { caso: Caso; siguiente: Caso }) {
  const { contexto, titulo, resumen, Ilustracion, pasos } = caso
  const visibles = pasos.filter((paso) => paso.texto)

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
          {visibles.map((paso) => (
            <section key={paso.titulo}>
              <h2>{paso.titulo}</h2>
              <p>{paso.texto}</p>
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
