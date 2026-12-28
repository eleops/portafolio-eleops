import type { Textos } from './tipos'

const BAPRO = 'Banco Provincia (Bapro) · con Technisys / Galileo'

export const es: Textos = {
  menu: {
    inicio: 'Inicio',
    soluciones: 'Soluciones',
    experiencia: 'Experiencia',
    servicios: 'Servicios',
    contacto: 'Contacto',
    idioma: 'Idioma',
  },
  portada: {
    titulo: 'Ingeniero Frontend y de Aplicaciones Móviles Híbridas',
    texto:
      'Más de 6 años creando aplicaciones web y móviles para banca digital y equipos de ventas en campo, con React, TypeScript y Capacitor. Trabajo desde la interfaz hasta los errores nativos de iOS y Android.',
    verSoluciones: 'Ver mis soluciones',
    contactar: 'Contactarme',
    foto: 'Leonel Vélez en una oficina',
  },
  soluciones: {
    titulo: 'Problemas que ayudé a resolver',
    ver: 'Ver cómo lo resolví',
    nota: 'Las ilustraciones son esquemas propios. No muestran pantallas reales ni información de los clientes.',
  },
  caso: {
    volver: 'Todas las soluciones',
    siguiente: 'Siguiente',
    nota: 'El código es privado por confidencialidad. Aquí explico el problema, mis decisiones y el resultado. La ilustración es un esquema propio.',
  },
  responsabilidades: {
    titulo: 'Más allá de programar',
    lista: [
      {
        titulo: 'Publicar en las dos tiendas',
        texto:
          'Participé activamente en la publicación de las apps de Difare y Banco Provincia en App Store y Google Play.',
      },
      {
        titulo: 'Definir la tecnología y la arquitectura',
        texto:
          'En la app de cobranzas de Difare elegí las tecnologías y planteé la arquitectura para que funcionara con o sin internet.',
      },
      {
        titulo: 'Proponer cómo organizar un monorepo',
        texto:
          'En Technisys, el proyecto era un monorepo. Varias veces propuse la arquitectura con la que debía nacer un repositorio nuevo.',
      },
    ],
  },
  experiencia: {
    titulo: 'Experiencia',
    lista: [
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
    ],
  },
  aptitudes: {
    titulo: 'Aptitudes',
    lista: [
      { area: 'Frontend', lista: ['React', 'TypeScript', 'JavaScript', 'Redux', 'Vite', 'Angular', 'HTML', 'CSS'] },
      { area: 'Móvil', lista: ['Capacitor', 'Ionic', 'Apache Cordova', 'Xcode', 'Android Studio'] },
      { area: 'Backend y datos', lista: ['.NET Core', 'C#', 'REST APIs', 'SQL Server', 'SQLite'] },
      {
        area: 'Calidad y entrega',
        lista: ['Jest', 'Debugging nativo', 'TalkBack', 'VoiceOver', 'Git', 'Releases móviles', 'Actualizaciones OTA'],
      },
      { area: 'Idiomas', lista: ['Español nativo', 'Inglés B2'] },
    ],
  },
  servicios: {
    titulo: 'En qué puedo ayudar',
    texto: 'Como parte de tu equipo o como asesor.',
    lista: [
      { titulo: 'Definición del proyecto', texto: 'Tecnología, estructura de la app, riesgos y plan por etapas.' },
      {
        titulo: 'Desarrollo frontend e híbrido',
        texto: 'React, TypeScript, Redux y Capacitor para iOS y Android.',
      },
      { titulo: 'Integración con backend', texto: 'REST APIs, .NET Core y SQL Server.' },
      {
        titulo: 'Calidad',
        texto: 'Pruebas con Jest, pruebas en iOS y Android, y solución de fallas propias de cada plataforma.',
      },
      {
        titulo: 'Lanzamiento en tiendas',
        texto: 'Preparación de builds y releases para App Store y Google Play, y actualizaciones remotas.',
      },
      {
        titulo: 'Seguridad',
        texto: 'Revisión de buenas prácticas en apps móviles, con la guía OWASP MAS como referencia.',
      },
    ],
    eleops: 'Asesoro a empresas bajo mi nombre comercial,',
  },
  contacto: { titulo: 'Hablemos de tu vacante o de tu app' },
  ilustraciones: {
    qr: {
      alt: 'Capas: interfaz propia, plugin existente e iOS y Android',
      interfaz: 'Interfaz propia',
      plugin: 'Plugin',
      sistemas: 'iOS y Android',
    },
    ota: {
      alt: 'Una versión nueva del contenido web llega a la app ya instalada',
      version: 'Versión nueva',
      app: ['App', 'instalada'],
      contenido: ['Contenido', 'actualizado'],
    },
    cobranzas: {
      alt: 'El teléfono guarda los cobros y los sincroniza con la API mediante pull y push',
      cartera: 'Mi cartera',
      cobro: 'Cobro',
    },
    accesibles: {
      alt: 'Un lector de pantalla enfoca el código vigente y no el vencido',
      codigo: 'Tu código',
      vencido: 'Vencido',
      vigente: 'Vigente',
    },
    teclado: {
      alt: 'Un teléfono con el teclado abierto y la barra del menú oculta, junto a uno con el teclado cerrado y la barra visible',
    },
    refresh: {
      alt: 'Un dedo desliza hacia abajo una lista y aparece el indicador de actualización',
      transferencias: 'Transferencias',
    },
  },
  casos: [
    {
      id: 'cobranzas-sin-internet',
      slug: 'cobranzas-sin-internet',
      contexto: 'Difare · con Integrity Solutions',
      titulo: 'Una app de cobranzas que funciona sin internet',
      resumen: 'El cobrador consulta su cartera y registra cobros en la calle, con o sin conexión.',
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
      slug: 'actualizaciones-remotas',
      contexto: BAPRO,
      titulo: 'Corregir errores sin pasar por la tienda',
      resumen: 'Actualizaciones en caliente (OTA) para la parte web de una app bancaria híbrida.',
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
      slug: 'pantallas-accesibles',
      contexto: BAPRO,
      titulo: 'Pantallas bancarias para quien usa lector de pantalla',
      resumen: 'Transferencias, legajo digital y tarjetas, probadas con TalkBack y VoiceOver.',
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
      slug: 'escaner-qr',
      contexto: BAPRO,
      titulo: 'Interfaz de escaneo QR construida desde cero',
      resumen: 'Un componente reutilizable para leer códigos QR, con manejo de errores.',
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
      slug: 'detector-de-teclado',
      contexto: BAPRO,
      titulo: 'Saber si el teclado está abierto, sin plugins',
      resumen: 'Un utilitario que funciona en la app nativa y también en el navegador del celular.',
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
      slug: 'pull-to-refresh',
      contexto: BAPRO,
      titulo: 'Deslizar para actualizar, sin pelear con el scroll',
      resumen: 'Un componente reutilizable con animación propia para iOS y Android.',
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
  ],
}
