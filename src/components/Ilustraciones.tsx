import type { ComponentType } from 'react'
import { useTextos } from '../i18n'
import type { CasoId } from '../i18n/tipos'

// Esquemas propios. No muestran pantallas reales ni información de los clientes.

export function EscanerQr() {
  const t = useTextos().t.ilustraciones.qr
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label={t.alt}>
      <path className="ix-flota" d="M220 20l190 60-190 60L30 80z" fill="#12A594" />
      <text className="ix-flota" x="220" y="87" textAnchor="middle" fill="#0B1526" fontSize="19" fontWeight="600">
        {t.interfaz}
      </text>
      <path d="M30 104l190 60 190-60v48l-190 60-190-60z" fill="#94A3B8" />
      <text x="220" y="188" textAnchor="middle" fill="#0B1526" fontSize="19" fontWeight="600">
        {t.plugin}
      </text>
      <path d="M30 176l190 60 190-60v56l-190 60-190-60z" fill="#2A3A57" />
      <text x="220" y="258" textAnchor="middle" fill="#fff" fontSize="19" fontWeight="600">
        {t.sistemas}
      </text>
    </svg>
  )
}

export function ActualizacionesRemotas() {
  const t = useTextos().t.ilustraciones.ota
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label={t.alt}>
      <path className="ix-nube" d="M66 128a38 38 0 0 1 8-75 52 52 0 0 1 98 6 35 35 0 0 1 4 69z" fill="#94A3B8" />
      <text className="ix-nube" x="120" y="104" textAnchor="middle" fill="#0B1526" fontSize="17" fontWeight="600">
        {t.version}
      </text>
      <path d="M120 146v66q0 24 24 24h86" fill="none" stroke="#12A594" strokeWidth="5" strokeLinecap="round" />
      <path
        className="ix-der"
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
        {t.app[0]}
      </text>
      <text x="336" y="108" textAnchor="middle" fill="#fff" fontSize="16">
        {t.app[1]}
      </text>
      <rect x="275" y="190" width="122" height="92" rx="10" fill="#12A594" />
      <text x="336" y="231" textAnchor="middle" fill="#0B1526" fontSize="16" fontWeight="600">
        {t.contenido[0]}
      </text>
      <text x="336" y="253" textAnchor="middle" fill="#0B1526" fontSize="16" fontWeight="600">
        {t.contenido[1]}
      </text>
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

export function CobranzasSinInternet() {
  const t = useTextos().t.ilustraciones.cobranzas
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label={t.alt}>
      <rect x="20" y="10" width="170" height="304" rx="28" fill="#0B1526" />
      <rect x="28" y="18" width="154" height="288" rx="22" fill="#fff" />
      <text x="44" y="58" fill="#0B1526" fontSize="17" fontWeight="600">
        {t.cartera}
      </text>
      <rect x="44" y="78" width="122" height="9" rx="4" fill="#CBD5E1" />
      <rect x="44" y="98" width="90" height="9" rx="4" fill="#CBD5E1" />
      <rect x="42" y="126" width="126" height="62" rx="10" fill="#12A594" />
      <text x="105" y="163" fill="#0B1526" fontSize="17" textAnchor="middle" fontWeight="600">
        {t.cobro}
      </text>
      <rect x="42" y="204" width="126" height="76" rx="10" fill="#1B2B48" />
      <text x="105" y="238" fill="#fff" fontSize="17" textAnchor="middle" fontWeight="600">
        SQLite
      </text>
      <text x="105" y="262" fill="#CBD5E1" fontSize="16" textAnchor="middle">
        commit
      </text>
      <text x="252" y="106" fill="#0B1526" fontSize="17" textAnchor="middle" fontWeight="600">
        pull
      </text>
      <path
        className="ix-izq"
        d="M300 122H208M222 110l-14 12 14 12"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="ix-der"
        d="M206 200h92M284 188l14 12-14 12"
        fill="none"
        stroke="#12A594"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="252" y="236" fill="#0B1526" fontSize="17" textAnchor="middle" fontWeight="600">
        push
      </text>
      <g fill="#1B2B48">
        <rect x="314" y="92" width="110" height="40" rx="8" />
        <rect x="314" y="140" width="110" height="40" rx="8" />
        <rect x="314" y="188" width="110" height="40" rx="8" />
      </g>
      <g fill="#94A3B8">
        <circle cx="332" cy="112" r="5" />
        <circle cx="332" cy="160" r="5" />
        <circle cx="332" cy="208" r="5" />
      </g>
      <text x="369" y="256" fill="#0B1526" fontSize="17" textAnchor="middle" fontWeight="600">
        API
      </text>
    </svg>
  )
}

export function PantallasAccesibles() {
  const t = useTextos().t.ilustraciones.accesibles
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label={t.alt}>
      <rect x="40" y="10" width="170" height="304" rx="28" fill="#0B1526" />
      <rect x="48" y="18" width="154" height="288" rx="22" fill="#fff" />
      <text x="64" y="58" fill="#0B1526" fontSize="17" fontWeight="600">
        {t.codigo}
      </text>
      <rect x="62" y="84" width="126" height="52" rx="10" fill="#E2DED5" />
      <text x="125" y="117" fill="#5B6678" fontSize="18" textAnchor="middle">
        {t.vencido}
      </text>
      <path d="M80 110h90" stroke="#5B6678" strokeWidth="3" />
      <rect x="55" y="157" width="140" height="68" rx="14" fill="none" stroke="#12A594" strokeWidth="5" />
      <rect x="62" y="164" width="126" height="54" rx="10" fill="#1B2B48" />
      <text x="125" y="198" fill="#fff" fontSize="18" textAnchor="middle" fontWeight="600">
        {t.vigente}
      </text>
      <rect x="64" y="248" width="120" height="9" rx="4" fill="#CBD5E1" />
      <rect x="64" y="268" width="84" height="9" rx="4" fill="#CBD5E1" />
      <path d="M232 150v82h24l34 30V120l-34 30z" fill="#1B2B48" transform="translate(16 0)" />
      <g fill="none" stroke="#12A594" strokeWidth="7" strokeLinecap="round">
        <path className="ix-onda" d="M328 166q18 25 0 50" />
        <path className="ix-onda dos" d="M352 146q34 45 0 90" />
        <path className="ix-onda tres" d="M376 126q50 65 0 130" />
      </g>
    </svg>
  )
}

export function DetectorTeclado() {
  const t = useTextos().t.ilustraciones.teclado
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label={t.alt}>
      <rect x="30" y="10" width="170" height="304" rx="28" fill="#0B1526" />
      <rect x="38" y="18" width="154" height="288" rx="22" fill="#fff" />
      <rect x="50" y="50" width="130" height="40" rx="8" fill="#fff" stroke="#12A594" strokeWidth="4" />
      <path className="ix-cursor" d="M66 60v20" stroke="#0B1526" strokeWidth="3" />
      <rect x="50" y="110" width="100" height="9" rx="4" fill="#CBD5E1" />
      <g className="ix-teclado">
        <path d="M38 190h154v94a22 22 0 0 1-22 22H60a22 22 0 0 1-22-22z" fill="#CBD5E1" />
        <g fill="#fff">
          <rect x="48" y="202" width="22" height="20" rx="4" />
          <rect x="76" y="202" width="22" height="20" rx="4" />
          <rect x="104" y="202" width="22" height="20" rx="4" />
          <rect x="132" y="202" width="22" height="20" rx="4" />
          <rect x="160" y="202" width="22" height="20" rx="4" />
          <rect x="48" y="230" width="22" height="20" rx="4" />
          <rect x="76" y="230" width="22" height="20" rx="4" />
          <rect x="104" y="230" width="22" height="20" rx="4" />
          <rect x="132" y="230" width="22" height="20" rx="4" />
          <rect x="160" y="230" width="22" height="20" rx="4" />
          <rect x="76" y="258" width="78" height="20" rx="4" />
        </g>
      </g>
      <rect x="240" y="10" width="170" height="304" rx="28" fill="#0B1526" />
      <rect x="248" y="18" width="154" height="288" rx="22" fill="#fff" />
      <rect x="260" y="50" width="130" height="40" rx="8" fill="#fff" stroke="#CBD5E1" strokeWidth="3" />
      <rect x="260" y="110" width="100" height="9" rx="4" fill="#CBD5E1" />
      <rect x="260" y="132" width="130" height="9" rx="4" fill="#CBD5E1" />
      <rect x="260" y="154" width="84" height="9" rx="4" fill="#CBD5E1" />
      <path d="M248 256h154v28a22 22 0 0 1-22 22H270a22 22 0 0 1-22-22z" fill="#12A594" />
      <g fill="#0B1526">
        <circle cx="286" cy="280" r="8" />
        <circle cx="325" cy="280" r="8" />
        <circle cx="364" cy="280" r="8" />
      </g>
    </svg>
  )
}

export function PullToRefresh() {
  const t = useTextos().t.ilustraciones.refresh
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label={t.alt}>
      <rect x="135" y="10" width="170" height="304" rx="28" fill="#0B1526" />
      <rect x="143" y="18" width="154" height="288" rx="22" fill="#fff" />
      <text x="220" y="54" fill="#0B1526" fontSize="17" textAnchor="middle" fontWeight="600">
        {t.transferencias}
      </text>
      <g className="ix-gira">
        <path d="M238 90a22 22 0 1 0 4 14" fill="none" stroke="#12A594" strokeWidth="6" strokeLinecap="round" />
        <path
          d="M242 78v15h-15"
          fill="none"
          stroke="#12A594"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <rect x="155" y="144" width="130" height="44" rx="8" fill="#F6F4EF" />
      <circle cx="175" cy="166" r="10" fill="#1B2B48" />
      <rect x="194" y="156" width="76" height="9" rx="4" fill="#CBD5E1" />
      <rect x="194" y="170" width="50" height="9" rx="4" fill="#CBD5E1" />
      <rect x="155" y="196" width="130" height="44" rx="8" fill="#F6F4EF" />
      <circle cx="175" cy="218" r="10" fill="#1B2B48" />
      <rect x="194" y="208" width="76" height="9" rx="4" fill="#CBD5E1" />
      <rect x="194" y="222" width="50" height="9" rx="4" fill="#CBD5E1" />
      <rect x="155" y="248" width="130" height="44" rx="8" fill="#F6F4EF" />
      <circle cx="175" cy="270" r="10" fill="#1B2B48" />
      <rect x="194" y="260" width="76" height="9" rx="4" fill="#CBD5E1" />
      <rect x="194" y="274" width="50" height="9" rx="4" fill="#CBD5E1" />
      <path
        className="ix-baja"
        d="M350 100v120M332 202l18 18 18-18"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="350" cy="78" r="20" fill="#1B2B48" />
    </svg>
  )
}

export const ilustraciones: Record<CasoId, ComponentType> = {
  'cobranzas-sin-internet': CobranzasSinInternet,
  'actualizaciones-remotas': ActualizacionesRemotas,
  'pantallas-accesibles': PantallasAccesibles,
  'escaner-qr': EscanerQr,
  'detector-de-teclado': DetectorTeclado,
  'pull-to-refresh': PullToRefresh,
}
