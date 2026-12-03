# LumaDev

Sitio de LumaDev: diseño y desarrollo de webs animadas para emprendimientos y pymes.

Hecho con **Next.js 16** (App Router) y **TypeScript**, exportado como sitio estático.
Animaciones con **GSAP + ScrollTrigger**, scroll suave con **Lenis** y 3D con **Three.js**.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera la carpeta out/ (HTML estático)
```

La carpeta `out/` se puede subir a cualquier hosting estático. En **Vercel** o **Netlify** alcanza con conectar este repo: detectan Next.js solos.

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| Número y mensaje de WhatsApp, dominio, email, LinkedIn | `src/lib/config.ts` |
| Preguntas frecuentes | `src/lib/content.ts` |
| Rubros, colores y estilos de "Probá tu marca" | `src/lib/tryBrand.ts` |
| Título, descripción e imagen para compartir | `src/app/layout.tsx` y `public/og-image.jpg` |
| Íconos (favicon) | `src/app/icon.png` y `src/app/apple-icon.png` |
| Estilos | `src/app/globals.css` |

Cuando tengas el dominio, cambialo en `SITE_URL` (`src/lib/config.ts`) para que la vista previa al compartir el link use la URL correcta.

## Estructura

```
src/
  app/
    layout.tsx          fuentes, metadatos (SEO y redes)
    page.tsx            arma la página con todas las secciones
    globals.css         estilos
  components/
    sections/           secciones estáticas (se generan como HTML en el build)
    interactive/        componentes con estado: TryBrand, Faq, Luma
    SectionRule.tsx     línea "(01) Servicios · Lo que hacemos"
    SiteEffects.tsx     arranca y limpia todas las animaciones
  effects/              animaciones (portadas del boceto HTML)
    scope.ts            listeners, timers y loops que se limpian solos
    waves.ts            líneas del hero
    scenes3d.ts         esfera de partículas y prismas 3D
    zoom.ts             zoom a través de "TU MARCA"
    ui.ts               nav, links internos, hora, detalles de tarjetas
    motion.ts           intro, Lenis y todas las animaciones de scroll
  lib/
    config.ts           datos de contacto y dominio
    content.ts          textos editables
    tryBrand.ts         datos de "Probá tu marca"
    bus.ts              comunicación entre Luma, el zoom y "Probá tu marca"
```

## Próximos pasos

- **Tipar `src/effects/`**: los módulos de animación se portaron tal cual del boceto y tienen `// @ts-nocheck`. Conviene tiparlos de a uno.
- **Versión en inglés**: mover los textos de `components/sections/` a archivos de contenido por idioma (`es` / `en`).
- **Rendimiento en celulares**: pausar el 3D fuera de pantalla y usar una versión más liviana en equipos de gama baja.
