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
        <b>Leonel Vélez Larrea</b>
        <a href={urlInicio('casos')}>Soluciones</a>
        <a href={urlInicio('experiencia')}>Experiencia</a>
        <a href={urlInicio('servicios')}>Servicios</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </>
  )
}
