import type { ComponentType } from 'react'
import {
  ActualizacionesRemotas,
  CobranzasSinInternet,
  DetectorTeclado,
  EscanerQr,
  PantallasAccesibles,
  PullToRefresh,
} from '../components/Ilustraciones'

export interface Paso {
  titulo: string
  texto: string
  puntos?: string[]
}

export interface Caso {
  id: string
  contexto: string
  titulo: string
  resumen: string
  Ilustracion: ComponentType
  pasos: Paso[]
}

const BAPRO = 'Banco Provincia (Bapro) · con Technisys / Galileo'

export const casos: Caso[] = [
  {
    id: 'cobranzas-sin-internet',
    contexto: 'Difare · con Integrity Solutions',
    titulo: 'Una app de cobranzas que funciona sin internet',
    resumen: 'El cobrador consulta su cartera y registra cobros en la calle, con o sin conexión.',
    Ilustracion: CobranzasSinInternet,
    pasos: [
      {
        titulo: 'El problema',
        texto:
          'Los cobradores trabajaban en la calle y necesitaban consultar su cartera de clientes y los saldos pendientes. Muchos viajaban a zonas con poca cobertura.',
      },
      {
        titulo: 'Cómo lo afronté',
        texto:
          'Antes de programar me reuní con el usuario final para entender su flujo real. Una duda clave era si dos personas entrarían con la misma cuenta, porque eso desincronizaría los datos. Confirmamos que no sucedía.',
      },
      {
        titulo: 'Qué descarté',
        texto: 'Exigir conexión permanente. No era viable para quienes trabajaban en zonas sin buena cobertura.',
      },
      {
        titulo: 'Cómo lo resolví',
        texto:
          'Definí la tecnología y la arquitectura, y desarrollé un flujo completo de pantallas que funciona con o sin internet, con Redux para el estado y SQLite para los datos. La sincronización sigue la lógica de Git:',
        puntos: [
          'Pull: con conexión, la app trae la cartera y los saldos desde la API.',
          'Commit: cada registro se guarda en SQLite, en el propio dispositivo.',
          'Push: al recuperar la conexión, el cobrador envía lo registrado a la API.',
        ],
      },
      { titulo: 'Resultado', texto: 'Llegó a producción y hoy la usan los vendedores de campo de Difare.' },
    ],
  },
  {
    id: 'actualizaciones-remotas',
    contexto: BAPRO,
    titulo: 'Corregir errores sin pasar por la tienda',
    resumen: 'Actualizaciones en caliente (OTA) para la parte web de una app bancaria híbrida.',
    Ilustracion: ActualizacionesRemotas,
    pasos: [
      {
        titulo: 'El problema',
        texto: 'Había errores que necesitábamos corregir en caliente, sin publicar una versión nueva en las tiendas.',
      },
      {
        titulo: 'Mi parte',
        texto:
          'Diseñé e implementé el puente entre la parte nativa y la parte web de la app. También colaboré en la librería propia de Technisys que usa la solución.',
      },
      {
        titulo: 'Cómo funciona',
        texto:
          'El contenido web de la app se empaqueta, se firma y se comprime antes de distribuirse. La app instalada lo recibe sin pasar por la tienda.',
      },
      { titulo: 'Resultado', texto: 'Llegó a producción y permite corregir errores de la vista de forma remota.' },
    ],
  },
  {
    id: 'pantallas-accesibles',
    contexto: BAPRO,
    titulo: 'Pantallas bancarias para quien usa lector de pantalla',
    resumen: 'Transferencias, legajo digital y tarjetas, probadas con TalkBack y VoiceOver.',
    Ilustracion: PantallasAccesibles,
    pasos: [
      {
        titulo: 'El problema',
        texto: 'Por norma del banco, las operaciones debían poder usarse con un lector de pantalla.',
      },
      {
        titulo: 'Cómo lo afronté',
        texto:
          'Desarrollé el árbol de accesibilidad de varias pantallas transaccionales: transferencias, legajo digital y tarjetas, como el pedido de una nueva. Las probé en dispositivos reales con TalkBack en Android y VoiceOver en iPhone.',
      },
      {
        titulo: 'El reto',
        texto:
          'En el segundo factor de autenticación, los códigos se renuevan solos. El lector seguía leyendo uno que ya había vencido.',
      },
      {
        titulo: 'Cómo lo resolví',
        texto: 'Detecté el momento exacto en que cambia el código para quitar el foco del anterior.',
      },
      {
        titulo: 'Resultado',
        texto: 'El usuario deja de escuchar un código que ya no sirve.',
      },
    ],
  },
  {
    id: 'escaner-qr',
    contexto: BAPRO,
    titulo: 'Interfaz de escaneo QR construida desde cero',
    resumen: 'Un componente reutilizable para leer códigos QR, con manejo de errores.',
    Ilustracion: EscanerQr,
    pasos: [
      {
        titulo: 'El problema',
        texto: 'La app necesitaba leer códigos QR en flujos como el segundo factor de autenticación.',
      },
      {
        titulo: 'Cómo lo afronté',
        texto:
          'Usé un solo plugin existente, que permitía abrir un hueco en la pantalla para mostrar la cámara. Todo lo que el usuario veía alrededor había que construirlo.',
      },
      {
        titulo: 'Cómo lo resolví',
        texto:
          'Desarrollé desde cero la interfaz completa del escáner, incluidos los casos en que falta el permiso de la cámara o el QR no es válido.',
      },
      {
        titulo: 'Resultado',
        texto: 'Un componente reutilizable que se usó en flujos como el segundo factor de autenticación.',
      },
    ],
  },
  {
    id: 'detector-de-teclado',
    contexto: BAPRO,
    titulo: 'Saber si el teclado está abierto, sin plugins',
    resumen: 'Un utilitario que funciona en la app nativa y también en el navegador del celular.',
    Ilustracion: DetectorTeclado,
    pasos: [
      {
        titulo: 'El problema',
        texto:
          'Había que ocultar la barra inferior del menú al abrirse el teclado. El plugin solo lo detectaba en la app nativa, y la banca también se usaba desde el navegador del celular.',
      },
      {
        titulo: 'Qué descarté',
        texto: 'Depender del plugin, porque dejaba sin solución a la versión web.',
      },
      {
        titulo: 'Cómo lo resolví',
        texto: 'Creé un utilitario que combina tres señales:',
        puntos: [
          'Foco: entrar en un campo de texto abre el teclado, y salir de él lo cierra.',
          'Tamaño del webview: Capacitor lo achica cuando aparece el teclado, así que medirlo ayuda a confirmar el estado.',
          'Botón atrás de Android: si el teclado estaba abierto, ese evento significa que se cerró.',
        ],
      },
      {
        titulo: 'Resultado',
        texto: 'La barra del menú se oculta mientras el usuario escribe, sin depender de un plugin.',
      },
    ],
  },
  {
    id: 'pull-to-refresh',
    contexto: BAPRO,
    titulo: 'Deslizar para actualizar, sin pelear con el scroll',
    resumen: 'Un componente reutilizable con animación propia para iOS y Android.',
    Ilustracion: PullToRefresh,
    pasos: [
      {
        titulo: 'El problema',
        texto: 'En las pantallas de transferencias, los datos solo se cargaban al entrar.',
      },
      {
        titulo: 'Cómo lo afronté',
        texto:
          'Diseñé un componente reutilizable que reproduce el gesto típico de deslizar para actualizar, con toda la animación hecha por mí, en ambos sistemas operativos.',
      },
      {
        titulo: 'El reto',
        texto: 'Cuando la pantalla tenía scroll, el mismo gesto servía para desplazarse y para actualizar.',
      },
      {
        titulo: 'Cómo lo resolví',
        texto:
          'Primero identifiqué qué nodo tenía el scroll y escuché su movimiento. Si el usuario se está desplazando, el gesto no se activa. Si no, se piden los datos nuevos.',
      },
      { titulo: 'Resultado', texto: 'Llegó a producción en las pantallas de transferencias.' },
    ],
  },
]
