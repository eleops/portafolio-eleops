import { createContext, useContext } from 'react'
import { en } from './en'
import { es } from './es'
import type { Idioma, Textos } from './tipos'

export const textos: Record<Idioma, Textos> = { es, en }

export const IdiomaContext = createContext<Idioma>('es')

export function useTextos() {
  const idioma = useContext(IdiomaContext)
  return { idioma, t: textos[idioma] }
}
