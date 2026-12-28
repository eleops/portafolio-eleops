import type { CSSProperties } from 'react'
import { useTextos } from '../i18n'

export function Responsabilidades() {
  const { t } = useTextos()

  return (
    <section className="f band" id="responsabilidades">
      <h2 data-entra>{t.responsabilidades.titulo}</h2>
      <ul className="sv resp">
        {t.responsabilidades.lista.map(({ titulo, texto }, i) => (
          <li key={titulo} data-entra style={{ '--i': i } as CSSProperties}>
            <h3>{titulo}</h3>
            {texto}
          </li>
        ))}
      </ul>
    </section>
  )
}
