import { textos } from './i18n'
import type { CasoId, Idioma } from './i18n/tipos'

const base = import.meta.env.BASE_URL

export const urlInicio = (idioma: Idioma, ancla = '') =>
  `${base}${idioma === 'en' ? 'en/' : ''}${ancla ? `#${ancla}` : ''}`

export const urlCaso = (idioma: Idioma, id: CasoId) => {
  const slug = textos[idioma].casos.find((caso) => caso.id === id)!.slug
  return idioma === 'en' ? `${base}en/solutions/${slug}/` : `${base}casos/${slug}/`
}
