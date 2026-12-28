import type { CSSProperties } from 'react'
import { responsabilidades } from '../data/responsabilidades'

export function Responsabilidades() {
  return (
    <section className="f band" id="responsabilidades">
      <h2 data-entra>Más allá de programar</h2>
      <ul className="sv resp">
        {responsabilidades.map(({ titulo, texto }, i) => (
          <li key={titulo} data-entra style={{ '--i': i } as CSSProperties}>
            <h3>{titulo}</h3>
            {texto}
          </li>
        ))}
      </ul>
    </section>
  )
}
