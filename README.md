# Portafolio de Leonel Vélez

**Español** · [English](README.en.md)

[![Portada del portafolio de Leonel Vélez Larrea](public/vista-previa/es/inicio.png)](https://eleops.github.io/portafolio-eleops/)

**[Ver el portafolio en línea](https://eleops.github.io/portafolio-eleops/)**

Soy Leonel Vélez Larrea, ingeniero frontend y de aplicaciones móviles híbridas, con más de 6 años de experiencia en banca digital y equipos de ventas en campo. Aquí cuento problemas reales que ayudé a resolver y las decisiones que tomé en cada uno.

## Soluciones

| Solución | De qué trata |
| --- | --- |
| [Una app de cobranzas que funciona sin internet](https://eleops.github.io/portafolio-eleops/casos/cobranzas-sin-internet/) | El cobrador consulta su cartera y registra cobros en la calle, con o sin conexión. |
| [Corregir errores sin pasar por la tienda](https://eleops.github.io/portafolio-eleops/casos/actualizaciones-remotas/) | Actualizaciones en caliente (OTA) para la parte web de una app bancaria híbrida. |
| [Pantallas bancarias para quien usa lector de pantalla](https://eleops.github.io/portafolio-eleops/casos/pantallas-accesibles/) | Transferencias, legajo digital y tarjetas, probadas con TalkBack y VoiceOver. |
| [Interfaz de escaneo QR construida desde cero](https://eleops.github.io/portafolio-eleops/casos/escaner-qr/) | Un componente reutilizable para leer códigos QR, con manejo de errores. |
| [Saber si el teclado está abierto, sin plugins](https://eleops.github.io/portafolio-eleops/casos/detector-de-teclado/) | Un utilitario que funciona en la app nativa y también en el navegador del celular. |
| [Deslizar para actualizar, sin pelear con el scroll](https://eleops.github.io/portafolio-eleops/casos/pull-to-refresh/) | Un componente reutilizable con animación propia para iOS y Android. |

El código de esos proyectos es privado por confidencialidad. Este repositorio contiene solo el código del portafolio, y sus ilustraciones son esquemas propios.

## Cómo está hecho

- **React 19, TypeScript y Vite**, sin librerías de animación ni de traducción.
- **Una página por solución e idioma.** Cada una tiene su propia dirección, título e imagen de vista previa para compartirla.
- **Animaciones ligadas al scroll**, hechas con CSS e `IntersectionObserver`. Respetan la opción de reducir movimiento del sistema.
- **Textos tipados.** Si falta una traducción, TypeScript lo detecta al compilar.

## Cómo ejecutarlo

Requiere Node.js 24.

```bash
npm install
npm run dev
```

`npm run build` genera el sitio en `dist`.

## Dónde editar

| Qué | Dónde |
| --- | --- |
| Textos en español y en inglés | `src/i18n/es.ts` y `src/i18n/en.ts` |
| Páginas y componentes | `src/pages` y `src/components` |
| Colores y diseño | `src/estilos.css` |
| Título y descripción al compartir | `index.html`, `en/`, `casos/` |
| Imagen al compartir (1200x630) | `public/vista-previa/<idioma>/<slug>.png` |

## Despliegue

Cada push a `main` compila el proyecto y lo publica en GitHub Pages con [`desplegar.yml`](.github/workflows/desplegar.yml).

## Contacto

[LinkedIn](https://www.linkedin.com/in/leonelvelez3141/) · Guayaquil, Ecuador

También asesoro a empresas bajo mi nombre comercial, EleOps.
