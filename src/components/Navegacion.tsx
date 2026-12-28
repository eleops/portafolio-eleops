import { useRef } from 'react'
import { urlCaso, urlInicio } from '../enlaces'
import { useAvancePagina } from '../hooks/useAnimaciones'
import { useTextos } from '../i18n'
import type { CasoId } from '../i18n/tipos'

const idiomas = [
  { codigo: 'es', nombre: 'Español' },
  { codigo: 'en', nombre: 'English' },
] as const

export function Navegacion({ casoId }: { casoId?: CasoId }) {
  const { idioma, t } = useTextos()
  const avance = useRef<HTMLDivElement>(null)
  useAvancePagina(avance)

  return (
    <>
      <div className="avance" ref={avance} aria-hidden="true" />
      <nav className="band">
        <a className="marca" href={urlInicio(idioma, 'inicio')}>
          Leonel Vélez Larrea
        </a>
        <div className="idiomas" role="group" aria-label={t.menu.idioma}>
          {idiomas.map(({ codigo, nombre }) => (
            <a
              key={codigo}
              href={casoId ? urlCaso(codigo, casoId) : urlInicio(codigo)}
              lang={codigo}
              hrefLang={codigo}
              aria-current={codigo === idioma || undefined}
            >
              {nombre}
            </a>
          ))}
        </div>
        <a href={urlInicio(idioma, 'inicio')}>{t.menu.inicio}</a>
        <a href={urlInicio(idioma, 'casos')}>{t.menu.soluciones}</a>
        <a href={urlInicio(idioma, 'experiencia')}>{t.menu.experiencia}</a>
        <a href={urlInicio(idioma, 'servicios')}>{t.menu.servicios}</a>
        <a href="#contacto">{t.menu.contacto}</a>
      </nav>
    </>
  )
}
