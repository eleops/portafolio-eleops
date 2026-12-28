const trayectoria = [
  {
    titulo: 'Frontend / Mobile Developer',
    lugar: 'Technisys (Galileo Financial Technologies)',
    fechas: 'Octubre de 2021 a diciembre de 2026',
    detalle:
      'Participé en la migración completa de la banca virtual de Banco Provincia de Argentina, en la web y en sus apps móviles, y en su lanzamiento en tiendas.',
  },
  {
    titulo: 'Full Stack / Mobile Developer',
    lugar: 'Integrity Solutions',
    fechas: 'Junio de 2020 a octubre de 2021',
    detalle:
      'Construí desde cero, como único ingeniero en su etapa inicial, la app de ventas y cobranzas de Difare, y participé en su lanzamiento en tiendas.',
  },
  { titulo: 'Ingeniería en Sistemas', lugar: 'Universidad de Guayaquil', fechas: '2016 a 2022' },
  { titulo: 'Idiomas', lugar: 'Español nativo e inglés B2', fechas: '' },
]

const tecnologias = [
  { area: 'Frontend', lista: 'React, TypeScript, JavaScript, Redux, Vite, Angular, HTML y CSS' },
  { area: 'Móvil', lista: 'Capacitor, Ionic, Apache Cordova, Xcode y Android Studio' },
  { area: 'Backend y datos', lista: '.NET Core, C#, REST APIs, SQL Server y SQLite' },
  { area: 'Calidad y entrega', lista: 'Jest, pruebas y debugging nativo, Git, releases móviles y actualizaciones OTA' },
]

export function Experiencia() {
  return (
    <section className="a band" id="experiencia">
      <div className="row">
        <div>
          <h2>Experiencia</h2>
          {trayectoria.map(({ titulo, lugar, fechas, detalle }) => (
            <div className="job" key={titulo}>
              <h3>{titulo}</h3>
              <p>{lugar}</p>
              {fechas && <p>{fechas}</p>}
              {detalle && <p className="detalle">{detalle}</p>}
            </div>
          ))}
        </div>
        <div>
          <h2>Tecnologías</h2>
          <dl className="tech">
            {tecnologias.map(({ area, lista }) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd>{lista}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
