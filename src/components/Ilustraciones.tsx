// Esquemas propios. No muestran pantallas reales ni información de los clientes.

export function EscanerQr() {
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label="Capas: interfaz en React, plugin de Capacitor y cámara nativa">
      <path d="M220 20l190 60-190 60L30 80z" fill="#12A594" />
      <text x="220" y="87" textAnchor="middle" fill="#0B1526" fontSize="19" fontWeight="600">
        Interfaz móvil
      </text>
      <path d="M30 104l190 60 190-60v48l-190 60-190-60z" fill="#94A3B8" />
      <text x="220" y="188" textAnchor="middle" fill="#0B1526" fontSize="19" fontWeight="600">
        Plugin propio
      </text>
      <path d="M30 176l190 60 190-60v56l-190 60-190-60z" fill="#2A3A57" />
      <text x="220" y="270" textAnchor="middle" fill="#fff" fontSize="19" fontWeight="600">
        iOS y Android
      </text>
    </svg>
  )
}

export function AppVentas() {
  return (
    <svg
      viewBox="0 0 440 320"
      role="img"
      aria-label="App móvil con secciones de ventas y cobranzas conectada a un servidor"
    >
      <rect x="30" y="10" width="170" height="304" rx="28" fill="#0B1526" />
      <rect x="38" y="18" width="154" height="288" rx="22" fill="#fff" />
      <text x="54" y="58" fill="#0B1526" fontSize="19" fontWeight="600">
        Mi ruta
      </text>
      <rect x="52" y="76" width="126" height="92" rx="10" fill="#0B1526" />
      <text x="66" y="150" fill="#fff" fontSize="18">
        Ventas
      </text>
      <path d="M66 92h8l7 24h28l6-17H78" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinejoin="round" />
      <rect x="52" y="180" width="126" height="92" rx="10" fill="#12A594" />
      <text x="66" y="254" fill="#0B1526" fontSize="18">
        Cobranzas
      </text>
      <rect x="66" y="196" width="46" height="28" rx="4" fill="none" stroke="#0B1526" strokeWidth="4" />
      <circle cx="89" cy="210" r="5" fill="#0B1526" />
      <path d="M214 160h72" stroke="#0B1526" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
      <g fill="#1B2B48">
        <rect x="300" y="92" width="120" height="40" rx="8" />
        <rect x="300" y="140" width="120" height="40" rx="8" />
        <rect x="300" y="188" width="120" height="40" rx="8" />
      </g>
      <g fill="#94A3B8">
        <circle cx="318" cy="112" r="5" />
        <circle cx="318" cy="160" r="5" />
        <circle cx="318" cy="208" r="5" />
      </g>
      <text x="360" y="256" textAnchor="middle" fill="#0B1526" fontSize="17">
        API y backend
      </text>
    </svg>
  )
}

export function ActualizacionesRemotas() {
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label="Una versión nueva del contenido web llega a la app ya instalada">
      <path d="M66 128a38 38 0 0 1 8-75 52 52 0 0 1 98 6 35 35 0 0 1 4 69z" fill="#94A3B8" />
      <text x="120" y="104" textAnchor="middle" fill="#0B1526" fontSize="17" fontWeight="600">
        Versión nueva
      </text>
      <path d="M120 146v66q0 24 24 24h86" fill="none" stroke="#12A594" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M220 222l16 14-16 14"
        fill="none"
        stroke="#12A594"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="254" y="10" width="164" height="300" rx="28" fill="#94A3B8" />
      <rect x="261" y="17" width="150" height="286" rx="22" fill="#0B1526" />
      <rect x="275" y="46" width="122" height="90" rx="10" fill="#2A3A57" />
      <text x="336" y="86" textAnchor="middle" fill="#fff" fontSize="16">
        App
      </text>
      <text x="336" y="108" textAnchor="middle" fill="#fff" fontSize="16">
        instalada
      </text>
      <rect x="275" y="190" width="122" height="92" rx="10" fill="#12A594" />
      <text x="336" y="231" textAnchor="middle" fill="#0B1526" fontSize="16" fontWeight="600">
        Contenido
      </text>
      <text x="336" y="253" textAnchor="middle" fill="#0B1526" fontSize="16" fontWeight="600">
        actualizado
      </text>
    </svg>
  )
}

export function BancaVirtual() {
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label="Una misma banca en navegador web y en teléfono">
      <rect x="10" y="20" width="350" height="240" rx="12" fill="#0B1526" />
      <path d="M10 54V32a12 12 0 0 1 12-12h326a12 12 0 0 1 12 12v22z" fill="#94A3B8" />
      <g fill="#0B1526">
        <circle cx="30" cy="37" r="5" />
        <circle cx="48" cy="37" r="5" />
        <circle cx="66" cy="37" r="5" />
      </g>
      <rect x="28" y="74" width="70" height="168" rx="6" fill="#1B2B48" />
      <rect x="114" y="74" width="226" height="64" rx="6" fill="#2A3A57" />
      <text x="130" y="112" fill="#fff" fontSize="18">
        Banca web
      </text>
      <g fill="#F6F4EF" opacity=".5">
        <rect x="114" y="156" width="170" height="9" rx="4" />
        <rect x="114" y="180" width="140" height="9" rx="4" />
        <rect x="114" y="204" width="160" height="9" rx="4" />
      </g>
      <rect x="296" y="86" width="126" height="224" rx="22" fill="#94A3B8" />
      <rect x="302" y="92" width="114" height="212" rx="17" fill="#0B1526" />
      <rect x="312" y="116" width="94" height="58" rx="8" fill="#12A594" />
      <text x="359" y="151" textAnchor="middle" fill="#0B1526" fontSize="16" fontWeight="600">
        App
      </text>
      <g fill="#F6F4EF" opacity=".6">
        <rect x="312" y="194" width="94" height="9" rx="4" />
        <rect x="312" y="216" width="70" height="9" rx="4" />
        <rect x="312" y="238" width="84" height="9" rx="4" />
      </g>
    </svg>
  )
}

export function LogoEleOps() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <rect width="96" height="96" rx="22" fill="#0B1526" />
      <g transform="translate(-2 -1.1)">
        <path d="M30 26V70H66" fill="none" stroke="#F6F4EF" strokeWidth="6" />
        <circle cx="30" cy="26" r="7" fill="#F6F4EF" />
        <circle cx="30" cy="70" r="7" fill="#F6F4EF" />
        <circle cx="68" cy="70" r="10" fill="#12A594" />
      </g>
    </svg>
  )
}
