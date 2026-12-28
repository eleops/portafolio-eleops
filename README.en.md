# Leonel Vélez's portfolio

[Español](README.md) · **English**

[![Cover of Leonel Vélez Larrea's portfolio](public/vista-previa/en/inicio.png)](https://eleops.github.io/portafolio-eleops/en/)

**[View the live portfolio](https://eleops.github.io/portafolio-eleops/en/)**

I'm Leonel Vélez Larrea, a frontend and hybrid mobile app engineer with 6+ years of experience in digital banking and field sales. This portfolio covers real problems I helped solve and the decisions I made in each one.

## Solutions

| Solution | What it is about |
| --- | --- |
| [A collections app that works offline](https://eleops.github.io/portafolio-eleops/en/solutions/offline-collections/) | Collectors check their clients and record payments on the road, with or without a connection. |
| [Fixing bugs without going through the store](https://eleops.github.io/portafolio-eleops/en/solutions/over-the-air-updates/) | Over-the-air (OTA) updates for the web layer of a hybrid banking app. |
| [Banking screens for people who use a screen reader](https://eleops.github.io/portafolio-eleops/en/solutions/accessible-banking-screens/) | Transfers, digital records and cards, tested with TalkBack and VoiceOver. |
| [A QR scanning interface built from scratch](https://eleops.github.io/portafolio-eleops/en/solutions/qr-scanner/) | A reusable component for reading QR codes, with error handling. |
| [Knowing if the keyboard is open, without plugins](https://eleops.github.io/portafolio-eleops/en/solutions/keyboard-detector/) | A utility that works in the native app and in the mobile browser too. |
| [Pull to refresh, without fighting the scroll](https://eleops.github.io/portafolio-eleops/en/solutions/pull-to-refresh/) | A reusable component with its own animation for iOS and Android. |

The code for those projects is private for confidentiality reasons. This repository only contains the portfolio's own code, and its illustrations are my own diagrams.

## How it is built

- **React 19, TypeScript and Vite**, with no animation or translation libraries.
- **One page per solution and language.** Each one has its own URL, title and preview image for sharing.
- **Scroll-driven animations** built with CSS and `IntersectionObserver`. They respect the system's reduced motion setting.
- **Typed copy.** If a translation is missing, TypeScript catches it at build time.

## Running it locally

Requires Node.js 24.

```bash
npm install
npm run dev
```

`npm run build` outputs the site to `dist`.

## Where to edit

| What | Where |
| --- | --- |
| Spanish and English copy | `src/i18n/es.ts` and `src/i18n/en.ts` |
| Pages and components | `src/pages` and `src/components` |
| Colors and layout | `src/estilos.css` |
| Title and description when shared | `index.html`, `en/`, `casos/` |
| Image when shared (1200x630) | `public/vista-previa/<language>/<slug>.png` |

## Deployment

Every push to `main` builds the project and publishes it to GitHub Pages with [`desplegar.yml`](.github/workflows/desplegar.yml).

## Contact

[LinkedIn](https://www.linkedin.com/in/leonelvelez3141/) · Guayaquil, Ecuador

I also advise companies under my trade name, EleOps.
