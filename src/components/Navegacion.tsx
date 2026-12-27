import { urlInicio } from '../enlaces'

export function Navegacion() {
  return (
    <nav className="band">
      <b>Leonel Vélez Larrea</b>
      <a href={urlInicio('casos')}>Soluciones</a>
      <a href={urlInicio('experiencia')}>Experiencia</a>
      <a href={urlInicio('servicios')}>Servicios</a>
      <a href="#contacto">Contacto</a>
    </nav>
  )
}
