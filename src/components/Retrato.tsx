import foto from '../assets/leonel-velez.jpg'
import { useTextos } from '../i18n'

export function Retrato() {
  const { t } = useTextos()

  return (
    <div className="retrato">
      <svg viewBox="0 0 520 560" aria-hidden="true">
        <path className="trazo" pathLength={1} d="M48 110V470H480" fill="none" stroke="#1B2B48" strokeWidth="30" />
        <g fill="#1B2B48">
          <circle cx="48" cy="110" r="34" />
          <circle cx="48" cy="470" r="34" />
        </g>
        <circle className="nodo-final" cx="472" cy="470" r="46" fill="#12A594" />
      </svg>
      <img src={foto} width="800" height="1000" alt={t.portada.foto} />
    </div>
  )
}
