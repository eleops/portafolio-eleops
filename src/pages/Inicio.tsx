import { useEffect, type CSSProperties } from 'react'
import { Experiencia } from '../components/Experiencia'
import { LogoEleOps } from '../components/Ilustraciones'
import { Responsabilidades } from '../components/Responsabilidades'
import { Soluciones } from '../components/Soluciones'
import { Retrato } from '../components/Retrato'
import { useEntradas } from '../hooks/useAnimaciones'
import { useTextos } from '../i18n'

export function Inicio() {
  const { t } = useTextos()
  useEntradas()

  // El contenido se dibuja después de cargar la página, así que el salto a un ancla se hace aquí.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <>
      <header className="hero band" id="inicio">
        <div>
          <h1>{t.portada.titulo}</h1>
          <p>{t.portada.texto}</p>
          <div className="go">
            <a href="#casos">{t.portada.verSoluciones}</a>
            <a href="#contacto">{t.portada.contactar}</a>
          </div>
        </div>
        <Retrato />
      </header>

      <Soluciones />

      <Responsabilidades />

      <Experiencia />

      <section className="w band" id="servicios">
        <h2 data-entra>{t.servicios.titulo}</h2>
        <p>{t.servicios.texto}</p>
        <ul className="sv">
          {t.servicios.lista.map(({ titulo, texto }, i) => (
            <li key={titulo} data-entra style={{ '--i': i % 3 } as CSSProperties}>
              <h3>{titulo}</h3>
              {texto}
            </li>
          ))}
        </ul>
        <p className="eo">
          <LogoEleOps />
          <span>
            {t.servicios.eleops}{' '}
            <b>
              Ele<i>Ops</i>
            </b>
            .
          </span>
        </p>
      </section>
    </>
  )
}
