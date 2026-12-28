import { useRef } from 'react'
import { urlInicio } from '../enlaces'
import { useAvancePagina } from '../hooks/useAnimaciones'

export function Navegacion() {
  const avance = useRef<HTMLDivElement>(null)
  useAvancePagina(avance)

  return (
    <>
      <div className="avance" ref={avance} aria-hidden="true" />
      <nav className="band">
        <a className="marca" href={urlInicio('inicio')}>
          Leonel Vélez Larrea
        </a>
        <a href={urlInicio('inicio')}>Inicio</a>
        <a href={urlInicio('casos')}>Soluciones</a>
        <a href={urlInicio('experiencia')}>Experiencia</a>
        <a href={urlInicio('servicios')}>Servicios</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </>
  )
}
