import { useEffect, type CSSProperties } from 'react'
import { Experiencia } from '../components/Experiencia'
import { LogoEleOps } from '../components/Ilustraciones'
import { Responsabilidades } from '../components/Responsabilidades'
import { Soluciones } from '../components/Soluciones'
import { Retrato } from '../components/Retrato'
import { servicios } from '../data/servicios'
import { useEntradas } from '../hooks/useAnimaciones'

export function Inicio() {
  useEntradas()

  // El contenido se dibuja después de cargar la página, así que el salto a un ancla se hace aquí.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <>
      <header className="hero band" id="inicio">
        <div>
          <h1>Ingeniero Frontend y de Aplicaciones Móviles Híbridas</h1>
          <p>
            Más de 6 años creando aplicaciones web y móviles para banca digital y equipos de ventas en campo, con React,
            TypeScript y Capacitor. Trabajo desde la interfaz hasta los errores nativos de iOS y Android.
          </p>
          <div className="go">
            <a href="#casos">Ver mis soluciones</a>
            <a href="#contacto">Contactarme</a>
          </div>
        </div>
        <Retrato />
      </header>

      <Soluciones />

      <Responsabilidades />

      <Experiencia />

      <section className="w band" id="servicios">
        <h2 data-entra>En qué puedo ayudar</h2>
        <p>Como parte de tu equipo o como asesor.</p>
        <ul className="sv">
          {servicios.map(({ titulo, texto }, i) => (
            <li key={titulo} data-entra style={{ '--i': i % 3 } as CSSProperties}>
              <h3>{titulo}</h3>
              {texto}
            </li>
          ))}
        </ul>
        <p className="eo">
          <LogoEleOps />
          <span>
            Asesoro a empresas bajo mi nombre comercial,{' '}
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
