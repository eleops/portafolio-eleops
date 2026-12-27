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
    contexto: 'Technisys · iOS y Android',
    titulo: 'Escáner QR con un plugin propio de Capacitor',
    resumen: 'Un módulo para escanear códigos QR dentro de una app híbrida, con una pantalla hecha a medida.',
    Ilustracion: EscanerQr,
    pasos: [
      {
        titulo: 'El problema',
        texto: 'Una app híbrida necesitaba escanear códigos QR con una interfaz diseñada a medida.',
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
        texto:
          'Diseñé e implementé el módulo: un plugin propio de Capacitor que comunica la app con el dispositivo, y la interfaz móvil del escáner.',
      },
      {
        titulo: 'Resultado',
        texto: 'Un escáner integrado en la app, con una interfaz totalmente personalizada.',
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
