import { useRef, type CSSProperties } from 'react'
import { useRecorrido } from '../hooks/useAnimaciones'

const trayectoria = [
  {
    titulo: 'Frontend / Mobile Developer',
    lugar: 'Technisys (Galileo Financial Technologies)',
    fechas: 'Octubre de 2021 a diciembre de 2026',
    detalle:
      'Participé en la migración completa de la banca virtual de Banco Provincia de Argentina, en la web y en sus apps móviles, y en su publicación en App Store y Google Play.',
  },
  {
    titulo: 'Full Stack / Mobile Developer',
    lugar: 'Integrity Solutions',
    fechas: 'Junio de 2020 a octubre de 2021',
    detalle:
      'Construí desde cero, como único ingeniero en su etapa inicial, la app de ventas y cobranzas de Difare, y participé en su publicación en App Store y Google Play.',
  },
  { titulo: 'Ingeniería en Sistemas', lugar: 'Universidad de Guayaquil', fechas: '2016 a 2022' },
]

const aptitudes = [
  { area: 'Frontend', lista: ['React', 'TypeScript', 'JavaScript', 'Redux', 'Vite', 'Angular', 'HTML', 'CSS'] },
  { area: 'Móvil', lista: ['Capacitor', 'Ionic', 'Apache Cordova', 'Xcode', 'Android Studio'] },
  { area: 'Backend y datos', lista: ['.NET Core', 'C#', 'REST APIs', 'SQL Server', 'SQLite'] },
  {
    area: 'Calidad y entrega',
    lista: ['Jest', 'Debugging nativo', 'TalkBack', 'VoiceOver', 'Git', 'Releases móviles', 'Actualizaciones OTA'],
  },
  { area: 'Idiomas', lista: ['Español nativo', 'Inglés B2'] },
]

export function Experiencia() {
  const recorrido = useRef<HTMLOListElement>(null)
  useRecorrido(recorrido)

  return (
    <section className="a band" id="experiencia">
      <div className="row">
        <div>
          <h2 data-entra>Experiencia</h2>
          <ol className="ruta trayectoria" ref={recorrido}>
            {trayectoria.map(({ titulo, lugar, fechas, detalle }) => (
              <li key={titulo}>
                <h3>{titulo}</h3>
                <p>{lugar}</p>
                <p>{fechas}</p>
                {detalle && <p className="detalle">{detalle}</p>}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 data-entra>Aptitudes</h2>
          <dl className="tech">
            {aptitudes.map(({ area, lista }) => (
              <div key={area} data-entra="grupo">
                <dt>{area}</dt>
                <dd>
                  <ul className="fichas">
                    {lista.map((nombre, i) => (
                      <li key={nombre} style={{ '--i': i } as CSSProperties}>
                        {nombre}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
