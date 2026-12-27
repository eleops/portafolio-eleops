import { useEffect } from 'react'
import { Experiencia } from '../components/Experiencia'
import { LogoEleOps } from '../components/Ilustraciones'
import { TelefonoQr } from '../components/TelefonoQr'
import { casos } from '../data/casos'
import { servicios } from '../data/servicios'
import { urlCaso } from '../enlaces'

export function Inicio() {
  // El contenido se dibuja después de cargar la página, así que el salto a un ancla se hace aquí.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <>
      <header className="hero band">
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
        <TelefonoQr />
      </header>

      <main className="a band" id="casos">
        <h2>Problemas que ayudé a resolver</h2>
        <div className="cards">
          {casos.map(({ id, contexto, titulo, resumen, Ilustracion }) => (
            <a className="card" href={urlCaso(id)} key={id}>
              <Ilustracion />
              <p className="where">{contexto}</p>
              <h3>{titulo}</h3>
              <p>{resumen}</p>
              <b>Ver cómo lo resolví</b>
            </a>
          ))}
        </div>
        <p className="note">
          Las ilustraciones son esquemas propios. No muestran pantallas reales ni información de los clientes.
        </p>
      </main>

      <Experiencia />

      <section className="w band" id="servicios">
        <h2>En qué puedo ayudar</h2>
        <p>Como parte de tu equipo o como asesor.</p>
        <ul className="sv">
          {servicios.map(({ titulo, texto }) => (
            <li key={titulo}>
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
