export type Idioma = 'es' | 'en'

export type CasoId =
  | 'cobranzas-sin-internet'
  | 'actualizaciones-remotas'
  | 'pantallas-accesibles'
  | 'escaner-qr'
  | 'detector-de-teclado'
  | 'pull-to-refresh'

export interface Paso {
  titulo: string
  texto: string
  /** Cada punto se escribe como 'Nombre: explicación'. */
  puntos?: string[]
}

export interface Caso {
  id: CasoId
  /** Última parte de la dirección de su página en este idioma. */
  slug: string
  contexto: string
  titulo: string
  resumen: string
  pasos: Paso[]
}

interface Bloque {
  titulo: string
  texto: string
}

/** Todo el texto del portafolio. Los dos idiomas deben tener las mismas claves. */
export interface Textos {
  menu: { inicio: string; soluciones: string; experiencia: string; servicios: string; contacto: string; idioma: string }
  portada: { titulo: string; texto: string; verSoluciones: string; contactar: string; foto: string }
  soluciones: { titulo: string; ver: string; nota: string }
  caso: { volver: string; siguiente: string; nota: string }
  responsabilidades: { titulo: string; lista: Bloque[] }
  experiencia: { titulo: string; lista: { titulo: string; lugar: string; fechas: string; detalle?: string }[] }
  aptitudes: { titulo: string; lista: { area: string; lista: string[] }[] }
  servicios: { titulo: string; texto: string; lista: Bloque[]; eleops: string }
  contacto: { titulo: string }
  ilustraciones: {
    qr: { alt: string; interfaz: string; plugin: string; sistemas: string }
    ota: { alt: string; version: string; app: [string, string]; contenido: [string, string] }
    cobranzas: { alt: string; cartera: string; cobro: string }
    accesibles: { alt: string; codigo: string; vencido: string; vigente: string }
    teclado: { alt: string }
    refresh: { alt: string; transferencias: string }
  }
  casos: Caso[]
}
