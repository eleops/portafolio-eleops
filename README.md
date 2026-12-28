# Portafolio de Leonel Vélez

Portafolio de Leonel Vélez Larrea, ingeniero frontend y de aplicaciones móviles híbridas. Reúne soluciones que ayudé a construir para banca digital y ventas en campo.

Cada solución tiene su propia página y se cuenta en cinco partes:

1. El problema
2. Cómo lo afronté
3. Qué descarté
4. Cómo lo resolví
5. Resultado

El código de esos proyectos es privado por confidencialidad. Este repositorio contiene solo el código del portafolio.

## Sitio

- Español: https://eleops.github.io/portafolio-eleops/
- English: https://eleops.github.io/portafolio-eleops/en/

Cada cambio en `main` se publica solo, con `.github/workflows/desplegar.yml`.

## Cómo ejecutarlo

Requiere Node.js 24.

```bash
npm install
npm run dev
```

`npm run build` genera el sitio en `dist`.

## Dónde editar

- `src/i18n/es.ts` y `src/i18n/en.ts`: todos los textos, en español y en inglés. TypeScript avisa si falta uno.
- `src/pages` y `src/components`: las páginas y sus partes.
- `src/estilos.css`: colores y diseño.
- `casos/<slug>/index.html` y `en/solutions/<slug>/index.html`: el título y la descripción que muestra LinkedIn al compartir cada página.
- `public/vista-previa/<idioma>/<slug>.png`: la imagen que muestra LinkedIn. Mide 1200x630 y `vite.config.ts` la enlaza con su página.

## Sobre mí

- **Especialidad:** React, TypeScript y Capacitor para iOS y Android.
- **Asesorías:** ayudo a empresas bajo mi nombre comercial, EleOps.
- **Contacto:** [LinkedIn](https://www.linkedin.com/in/leonelvelez3141/)
