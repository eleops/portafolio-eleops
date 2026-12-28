import { useEffect, useState, type RefObject } from 'react'

const LINEA = 0.62 // Altura de la pantalla, de 0 a 1, en la que un punto del recorrido se activa.

const limitar = (n: number) => Math.min(1, Math.max(0, n))

/** Ejecuta `medir` al montar y en cada scroll o cambio de tamaño, como máximo una vez por cuadro. */
function alDesplazar(medir: () => void) {
  let cuadro = 0
  const pedir = () => {
    cuadro ||= requestAnimationFrame(() => {
      cuadro = 0
      medir()
    })
  }
  medir()
  addEventListener('scroll', pedir, { passive: true })
  addEventListener('resize', pedir)
  return () => {
    cancelAnimationFrame(cuadro)
    removeEventListener('scroll', pedir)
    removeEventListener('resize', pedir)
  }
}

/**
 * Recorrido de puntos unidos por una línea que se llena con el scroll.
 * Marca cada hijo con data-pasado y --tramo, y devuelve el índice del punto actual.
 */
export function useRecorrido(ref: RefObject<HTMLElement | null>) {
  const [actual, setActual] = useState(0)

  useEffect(
    () =>
      alDesplazar(() => {
        const alto = innerHeight
        const alFinal = scrollY > 0 && scrollY + alto >= document.documentElement.scrollHeight - 2
        let ultimo = 0
        Array.from(ref.current?.children ?? []).forEach((hijo, i) => {
          const punto = hijo as HTMLElement
          const { top, height } = punto.getBoundingClientRect()
          const tramo = alFinal ? 1 : limitar((alto * LINEA - top) / height)
          punto.style.setProperty('--tramo', tramo.toFixed(3))
          punto.toggleAttribute('data-pasado', tramo > 0)
          if (tramo > 0) ultimo = i
        })
        setActual(ultimo)
      }),
    [ref],
  )

  return actual
}

/** Muestra con una entrada suave los elementos con data-entra cuando llegan a la pantalla. */
export function useEntradas() {
  useEffect(() => {
    const elementos = document.querySelectorAll('[data-entra]')
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return
          target.setAttribute('data-visto', '')
          observador.unobserve(target)
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    elementos.forEach((elemento) => observador.observe(elemento))
    return () => observador.disconnect()
  }, [])
}

/** Barra de avance de la página. */
export function useAvancePagina(ref: RefObject<HTMLElement | null>) {
  useEffect(
    () =>
      alDesplazar(() => {
        const total = document.documentElement.scrollHeight - innerHeight
        ref.current?.style.setProperty('--avance', total > 0 ? limitar(scrollY / total).toFixed(4) : '0')
      }),
    [ref],
  )
}
