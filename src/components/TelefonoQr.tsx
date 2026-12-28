const N = 21
const LADO = 150 / N

// Patrón decorativo con forma de código QR. No contiene información.
function crearModulos() {
  const esquinas = [
    [0, 0],
    [14, 0],
    [0, 14],
  ]
  const modulos: [number, number][] = []
  let semilla = 7
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const esquina = esquinas.find(([a, b]) => x >= a - 1 && x <= a + 7 && y >= b - 1 && y <= b + 7)
      let lleno: boolean
      if (esquina) {
        const i = x - esquina[0]
        const j = y - esquina[1]
        const dentro = i >= 0 && j >= 0 && i <= 6 && j <= 6
        lleno = dentro && (i % 6 === 0 || j % 6 === 0 || (i > 1 && i < 5 && j > 1 && j < 5))
      } else {
        semilla = (semilla * 16807) % 2147483647
        lleno = semilla % 100 < 48
      }
      if (lleno) modulos.push([x, y])
    }
  }
  return modulos
}

const MODULOS = crearModulos()

export function TelefonoQr() {
  return (
    <svg viewBox="0 0 520 560" role="img" aria-label="Ilustración de un teléfono que escanea un código QR">
      <defs>
        <clipPath id="k">
          <rect x="137" y="52" width="266" height="560" rx="32" />
        </clipPath>
      </defs>
      <path className="trazo" pathLength={1} d="M62 120V440H468" fill="none" stroke="#1B2B48" strokeWidth="30" />
      <g fill="#1B2B48">
        <circle cx="62" cy="120" r="34" />
        <circle cx="62" cy="440" r="34" />
      </g>
      <circle className="nodo-final" cx="470" cy="440" r="46" fill="#12A594" />
      <rect x="124" y="38" width="292" height="590" rx="46" fill="#94A3B8" />
      <rect x="130" y="44" width="280" height="578" rx="40" fill="#0B1526" />
      <g clipPath="url(#k)">
        <rect x="137" y="52" width="266" height="560" fill="#1B2B48" />
      </g>
      <rect x="230" y="64" width="80" height="20" rx="10" fill="#0B1526" />
      <text x="270" y="128" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="500">
        Escanea el código
      </text>
      <rect x="185" y="195" width="170" height="170" rx="10" fill="#fff" />
      <g fill="#0B1526">
        {MODULOS.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={195 + x * LADO} y={205 + y * LADO} width={LADO + 0.3} height={LADO + 0.3} />
        ))}
      </g>
      <g fill="none" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round">
        <path d="M167 212v-35h35M338 177h35v35M373 348v35h-35M202 383h-35v-35" />
      </g>
      <rect className="scan" x="172" y="278" width="196" height="4" rx="2" fill="#12A594" />
      <rect x="165" y="430" width="210" height="50" rx="25" fill="#94A3B8" />
      <text x="270" y="461" textAnchor="middle" fill="#0B1526" fontSize="17" fontWeight="600">
        Buscando código
      </text>
      <text x="270" y="522" textAnchor="middle" fill="#F6F4EF" fontSize="16">
        Ingresar a mano
      </text>
    </svg>
  )
}
