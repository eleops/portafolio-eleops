import type { Textos } from './tipos'

const BAPRO = 'Banco Provincia (Bapro) · with Technisys / Galileo'

export const en: Textos = {
  menu: {
    inicio: 'Home',
    soluciones: 'Solutions',
    experiencia: 'Experience',
    servicios: 'Services',
    contacto: 'Contact',
    idioma: 'Language',
  },
  portada: {
    titulo: 'Frontend & Hybrid Mobile App Engineer',
    texto:
      '6+ years building web and mobile apps for digital banking and field sales teams with React, TypeScript and Capacitor. I work on everything from the interface to native iOS and Android bugs.',
    verSoluciones: 'See my solutions',
    contactar: 'Contact me',
    foto: 'Leonel Vélez in an office',
  },
  soluciones: {
    titulo: 'Problems I helped solve',
    ver: 'See how I solved it',
    nota: 'The illustrations are my own diagrams. They do not show real screens or client information.',
  },
  caso: {
    volver: 'All solutions',
    siguiente: 'Next',
    nota: 'The code is private for confidentiality reasons. Here I explain the problem, my decisions and the result. The illustration is my own diagram.',
  },
  responsabilidades: {
    titulo: 'Beyond coding',
    lista: [
      {
        titulo: 'Releasing to both stores',
        texto:
          'I took an active part in releasing the Difare and Banco Provincia apps on the App Store and Google Play.',
      },
      {
        titulo: 'Defining technology and architecture',
        texto:
          "For Difare's collections app, I chose the technologies and designed the architecture so it would work with or without internet.",
      },
      {
        titulo: 'Proposing how to organize a monorepo',
        texto:
          'At Technisys, the project was a monorepo. On several occasions I proposed the architecture for a new repository.',
      },
    ],
  },
  experiencia: {
    titulo: 'Experience',
    lista: [
      {
        titulo: 'Frontend / Mobile Developer',
        lugar: 'Technisys (Galileo Financial Technologies)',
        fechas: 'October 2021 to December 2026',
        detalle:
          "I took part in the full migration of Banco Provincia de Argentina's online banking platform, across web and mobile apps, and in its release on the App Store and Google Play.",
      },
      {
        titulo: 'Full Stack / Mobile Developer',
        lugar: 'Integrity Solutions',
        fechas: 'June 2020 to October 2021',
        detalle:
          "I built Difare's sales and collections app from scratch, as the only engineer in its initial stage, and took part in its release on the App Store and Google Play.",
      },
      { titulo: 'Systems Engineering', lugar: 'Universidad de Guayaquil', fechas: '2016 to 2022' },
    ],
  },
  aptitudes: {
    titulo: 'Skills',
    lista: [
      { area: 'Frontend', lista: ['React', 'TypeScript', 'JavaScript', 'Redux', 'Vite', 'Angular', 'HTML', 'CSS'] },
      { area: 'Mobile', lista: ['Capacitor', 'Ionic', 'Apache Cordova', 'Xcode', 'Android Studio'] },
      { area: 'Backend and data', lista: ['.NET Core', 'C#', 'REST APIs', 'SQL Server', 'SQLite'] },
      {
        area: 'Quality and delivery',
        lista: ['Jest', 'Native debugging', 'TalkBack', 'VoiceOver', 'Git', 'Mobile releases', 'OTA updates'],
      },
      { area: 'Languages', lista: ['Native Spanish', 'English B2'] },
    ],
  },
  servicios: {
    titulo: 'How I can help',
    texto: 'As part of your team or as an advisor.',
    lista: [
      { titulo: 'Project definition', texto: 'Technology, app structure, risks and a phased plan.' },
      {
        titulo: 'Frontend and hybrid development',
        texto: 'React, TypeScript, Redux and Capacitor for iOS and Android.',
      },
      { titulo: 'Backend integration', texto: 'REST APIs, .NET Core and SQL Server.' },
      { titulo: 'Quality', texto: 'Jest tests, testing on iOS and Android, and fixing platform-specific bugs.' },
      {
        titulo: 'App store launch',
        texto: 'Preparing builds and releases for the App Store and Google Play, plus over-the-air updates.',
      },
      { titulo: 'Security', texto: 'Review of mobile app good practices, using the OWASP MAS guide as a reference.' },
    ],
    eleops: 'I advise companies under my trade name,',
  },
  contacto: { titulo: "Let's talk about your role or your app" },
  ilustraciones: {
    qr: {
      alt: 'Layers: custom interface, existing plugin, and iOS and Android',
      interfaz: 'Custom UI',
      plugin: 'Plugin',
      sistemas: 'iOS and Android',
    },
    ota: {
      alt: 'A new version of the web content reaches the installed app',
      version: 'New version',
      app: ['Installed', 'app'],
      contenido: ['Updated', 'content'],
    },
    cobranzas: {
      alt: 'The phone stores payments and syncs them with the API through pull and push',
      cartera: 'My clients',
      cobro: 'Payment',
    },
    accesibles: {
      alt: 'A screen reader focuses on the valid code, not the expired one',
      codigo: 'Your code',
      vencido: 'Expired',
      vigente: 'Valid',
    },
    teclado: {
      alt: 'A phone with the keyboard open and the menu bar hidden, next to one with the keyboard closed and the bar visible',
    },
    refresh: { alt: 'A finger pulls a list down and the refresh indicator appears', transferencias: 'Transfers' },
  },
  casos: [
    {
      id: 'cobranzas-sin-internet',
      slug: 'offline-collections',
      contexto: 'Difare · with Integrity Solutions',
      titulo: 'A collections app that works offline',
      resumen: 'Collectors check their clients and record payments on the road, with or without a connection.',
      pasos: [
        {
          titulo: 'The problem',
          texto:
            'Collectors worked on the road and needed to check their client portfolio and outstanding balances. Many traveled to areas with poor coverage.',
        },
        {
          titulo: 'How I approached it',
          texto:
            'Before writing code, I met with the end user to understand their real workflow. A key question was whether two people would log in with the same account, because that would put the data out of sync. We confirmed that it did not happen.',
        },
        {
          titulo: 'What I ruled out',
          texto:
            'Requiring a permanent connection. It was not viable for people working in areas without good coverage.',
        },
        {
          titulo: 'How I solved it',
          texto:
            'I defined the technology and architecture, and built a complete flow of screens that works with or without internet, with Redux for state and SQLite for data. Syncing follows the logic of Git:',
          puntos: [
            'Pull: when online, the app fetches the portfolio and balances from the API.',
            'Commit: each record is saved in SQLite, on the device itself.',
            'Push: once back online, the collector sends the saved records to the API.',
          ],
        },
        { titulo: 'Result', texto: "It reached production, and Difare's field sales team uses it today." },
      ],
    },
    {
      id: 'actualizaciones-remotas',
      slug: 'over-the-air-updates',
      contexto: BAPRO,
      titulo: 'Fixing bugs without going through the store',
      resumen: 'Over-the-air (OTA) updates for the web layer of a hybrid banking app.',
      pasos: [
        {
          titulo: 'The problem',
          texto: 'There were bugs we needed to hotfix without publishing a new version in the stores.',
        },
        {
          titulo: 'My part',
          texto:
            "I designed and implemented the bridge between the native and web layers of the app. I also contributed to Technisys' in-house library that the solution uses.",
        },
        {
          titulo: 'How it works',
          texto:
            "The app's web content is bundled, signed and compressed before distribution. The installed app receives it without going through the store.",
        },
        { titulo: 'Result', texto: 'It reached production and makes it possible to fix view-layer bugs remotely.' },
      ],
    },
    {
      id: 'pantallas-accesibles',
      slug: 'accessible-banking-screens',
      contexto: BAPRO,
      titulo: 'Banking screens for people who use a screen reader',
      resumen: 'Transfers, digital records and cards, tested with TalkBack and VoiceOver.',
      pasos: [
        { titulo: 'The problem', texto: 'Bank policy required transactions to be usable with a screen reader.' },
        {
          titulo: 'How I approached it',
          texto:
            'I built the accessibility tree for several transactional screens: transfers, digital records and cards, such as requesting a new one. I tested them on real devices with TalkBack on Android and VoiceOver on iPhone.',
        },
        {
          titulo: 'The challenge',
          texto:
            'In two-factor authentication, codes renew on their own. The screen reader kept reading one that had already expired.',
        },
        {
          titulo: 'How I solved it',
          texto: 'I detected the exact moment the code changes in order to remove focus from the previous one.',
        },
        { titulo: 'Result', texto: 'Users no longer hear a code that has stopped working.' },
      ],
    },
    {
      id: 'escaner-qr',
      slug: 'qr-scanner',
      contexto: BAPRO,
      titulo: 'A QR scanning interface built from scratch',
      resumen: 'A reusable component for reading QR codes, with error handling.',
      pasos: [
        { titulo: 'The problem', texto: 'The app needed to read QR codes in flows such as two-factor authentication.' },
        {
          titulo: 'How I approached it',
          texto:
            'I used a single existing plugin, which made it possible to open a gap in the screen to show the camera. Everything the user saw around it had to be built.',
        },
        {
          titulo: 'How I solved it',
          texto:
            "I built the scanner's complete interface from scratch, including the cases where camera permission is missing or the QR code is not valid.",
        },
        { titulo: 'Result', texto: 'A reusable component that was used in flows such as two-factor authentication.' },
      ],
    },
    {
      id: 'detector-de-teclado',
      slug: 'keyboard-detector',
      contexto: BAPRO,
      titulo: 'Knowing if the keyboard is open, without plugins',
      resumen: 'A utility that works in the native app and in the mobile browser too.',
      pasos: [
        {
          titulo: 'The problem',
          texto:
            'The bottom menu bar had to be hidden when the keyboard opened. The plugin could only detect it in the native app, and the bank was also used from the mobile browser.',
        },
        {
          titulo: 'What I ruled out',
          texto: 'Relying on the plugin, because it left the web version without a solution.',
        },
        {
          titulo: 'How I solved it',
          texto: 'I created a utility that combines three signals:',
          puntos: [
            'Focus: entering a text field opens the keyboard, and leaving it closes it.',
            'Webview size: Capacitor shrinks it when the keyboard appears, so measuring it helps confirm the state.',
            'Android back button: if the keyboard was open, that event means it was closed.',
          ],
        },
        { titulo: 'Result', texto: 'The menu bar hides while the user types, without relying on a plugin.' },
      ],
    },
    {
      id: 'pull-to-refresh',
      slug: 'pull-to-refresh',
      contexto: BAPRO,
      titulo: 'Pull to refresh, without fighting the scroll',
      resumen: 'A reusable component with its own animation for iOS and Android.',
      pasos: [
        { titulo: 'The problem', texto: 'On the transfer screens, data was only loaded on entry.' },
        {
          titulo: 'How I approached it',
          texto:
            'I designed a reusable component that reproduces the usual pull-to-refresh gesture, with all the animation made by me, on both operating systems.',
        },
        {
          titulo: 'The challenge',
          texto: 'When the screen had scroll, the same gesture was used both to scroll and to refresh.',
        },
        {
          titulo: 'How I solved it',
          texto:
            'First I identified which node had the scroll and listened to its movement. If the user is scrolling, the gesture is not triggered. Otherwise, the new data is requested.',
        },
        { titulo: 'Result', texto: 'It reached production on the transfer screens.' },
      ],
    },
  ],
}
