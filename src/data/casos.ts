import type { ComponentType } from 'react'
import { ActualizacionesRemotas, AppVentas, BancaVirtual, EscanerQr } from '../components/Ilustraciones'

export interface Paso {
  titulo: string
  /** Un paso sin texto no se muestra. */
  texto: string
}

export interface Caso {
  id: string
  contexto: string
  titulo: string
  resumen: string
  Ilustracion: ComponentType
  pasos: Paso[]
}

export const casos: Caso[] = [
  {
    id: 'escaner-qr',
    contexto: 'Banco Provincia (Bapro) · con Technisys / Galileo',
    titulo: 'Interfaz de escaneo QR construida desde cero',
    resumen: 'Un componente reutilizable para leer códigos QR en la app de Banco Provincia, con manejo de errores.',
    Ilustracion: EscanerQr,
    pasos: [
      {
        titulo: 'El problema',
        texto:
          'La app móvil de Banco Provincia necesitaba leer códigos QR en flujos como el segundo factor de autenticación.',
      },
      {
        titulo: 'Cómo lo afronté',
        texto:
          'Usé un solo plugin existente, que permitía abrir un hueco en la pantalla para mostrar la cámara. Todo lo que el usuario veía alrededor había que construirlo.',
      },
      {
        titulo: 'Qué descarté',
        texto: '',
      },
      {
        titulo: 'Cómo lo resolví',
        texto:
          'Desarrollé desde cero la interfaz completa del escáner, incluidos los casos en que falta el permiso de la cámara o el QR no es válido. La preparé como un componente reutilizable.',
      },
      {
        titulo: 'Resultado',
        texto: 'Un componente reutilizable que se usó en flujos como el segundo factor de autenticación.',
      },
    ],
  },
  {
    id: 'app-ventas-en-campo',
    contexto: 'Difare · con Integrity Solutions',
    titulo: 'Una app de ventas y cobranzas, desde cero',
    resumen: 'La app móvil de los vendedores en campo, construida como único ingeniero en su etapa inicial.',
    Ilustracion: AppVentas,
    pasos: [
      {
        titulo: 'El problema',
        texto: 'Los vendedores en campo de Difare necesitaban una app móvil para sus ventas y cobranzas.',
      },
      {
        titulo: 'Cómo lo afronté',
        texto: 'Fui el único ingeniero a cargo de la implementación inicial.',
      },
      {
        titulo: 'Qué descarté',
        texto: '',
      },
      {
        titulo: 'Cómo lo resolví',
        texto:
          'Desarrollé la app con Ionic, Angular y Cordova, funcionalidades de backend con .NET Core y las integraciones con REST APIs. También me encargué de la compilación, las pruebas y la preparación de los releases.',
      },
      {
        titulo: 'Resultado',
        texto: 'App construida desde cero y acompañada en todo su ciclo, de la primera versión al despliegue.',
      },
    ],
  },
  {
    id: 'actualizaciones-remotas',
    contexto: 'Technisys · apps híbridas',
    titulo: 'Actualizaciones remotas para apps móviles',
    resumen: 'Una solución para actualizar de forma remota las apps móviles y sus bundles.',
    Ilustracion: ActualizacionesRemotas,
    pasos: [
      {
        titulo: 'El problema',
        texto: 'Hacía falta una forma de actualizar de manera remota las apps móviles y sus bundles.',
      },
      {
        titulo: 'Cómo lo afronté',
        texto: '',
      },
      {
        titulo: 'Qué descarté',
        texto: '',
      },
      {
        titulo: 'Cómo lo resolví',
        texto: 'Participé en la implementación de la solución de actualizaciones remotas, en equipo.',
      },
      {
        titulo: 'Resultado',
        texto: 'Una vía para actualizar los bundles de la app de forma remota.',
      },
    ],
  },
  {
    id: 'banca-virtual',
    contexto: 'Banco Provincia, Argentina · con Technisys',
    titulo: 'Migración completa de una banca virtual',
    resumen: 'La banca de un banco argentino, migrada en la web y en sus apps móviles híbridas.',
    Ilustracion: BancaVirtual,
    pasos: [
      {
        titulo: 'El problema',
        texto: 'Migrar el sistema de banca virtual del banco, tanto en la web como en las apps móviles híbridas.',
      },
      {
        titulo: 'Cómo lo afronté',
        texto: 'Participé en equipo durante la migración completa.',
      },
      {
        titulo: 'Qué descarté',
        texto: '',
      },
      {
        titulo: 'Cómo lo resolví',
        texto: 'Desarrollé funcionalidades y módulos bancarios con React, TypeScript, Vite y Redux.',
      },
      {
        titulo: 'Resultado',
        texto: 'Migración completa en web y móvil.',
      },
    ],
  },
]
