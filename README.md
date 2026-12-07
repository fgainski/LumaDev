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
| Todos los textos del sitio, en español | `src/i18n/es.ts` |
| Todos los textos del sitio, en inglés | `src/i18n/en.ts` |
| Título y descripción de la página (pestaña, Google, redes) | `meta` dentro de `src/i18n/es.ts` y `en.ts` |
| Imagen para compartir | `public/og-image.jpg` (español) y `public/og-image-en.jpg` (inglés) |
| Número de WhatsApp, dominio, email, LinkedIn | `src/lib/config.ts` |
| Colores y estilos de "Probá tu marca" | `src/lib/tryBrand.ts` |
| Íconos (favicon) | `src/app/icon.png` y `src/app/apple-icon.png` |
| Estilos | `src/app/globals.css` |

Cuando tengas el dominio, cambialo en `SITE_URL` (`src/lib/config.ts`) para que la vista previa al compartir el link use la URL correcta.

## Idiomas

El sitio está en español en `/` y en inglés en `/en`; se cambia desde el selector ES / EN del encabezado.
Los textos de cada idioma están en `src/i18n/es.ts` y `src/i18n/en.ts`, con las mismas claves
(si falta una en inglés, TypeScript avisa). Dentro de los textos, `*palabra*` va en cursiva con degradé
y `**palabra**` en negrita.

## Estructura

```
src/
  app/
    layout.tsx          layout general (fuentes, metadatos en español)
    page.tsx            versión en español ("/")
    en/                 versión en inglés ("/en"): layout.tsx + page.tsx
    globals.css         estilos
  i18n/
    es.ts / en.ts       textos de cada idioma
    rich.tsx            convierte *cursiva* y **negrita** de los textos
  components/
    HomePage.tsx        arma la página con todas las secciones (igual en los dos idiomas)
    sections/           secciones estáticas (se generan como HTML en el build)
    interactive/        componentes con estado: TryBrand, Faq, Luma
    SectionRule.tsx     línea "(01) Servicios · Lo que hacemos"
    SiteEffects.tsx     arranca y limpia todas las animaciones
  effects/              animaciones (portadas del boceto HTML)
    scope.ts            listeners, timers y loops que se limpian solos
    waves.ts            líneas del hero
    scenes3d.ts         esfera de partículas y prismas 3D
    zoom.ts             zoom a través de "TU MARCA" / "YOUR BRAND"
    ui.ts               nav, links internos, hora, detalles de tarjetas
    motion.ts           intro, Lenis y todas las animaciones de scroll
  lib/
    config.ts           datos de contacto y dominio
    site.tsx            fuentes, metadatos y <html> de cada idioma
    tryBrand.ts         datos de "Probá tu marca"
    bus.ts              comunicación entre Luma, el zoom y "Probá tu marca"
```

## Próximos pasos

- **Tipar `src/effects/`**: los módulos de animación se portaron tal cual del boceto y tienen `// @ts-nocheck`. Conviene tiparlos de a uno.
- **Rendimiento en celulares**: pausar el 3D fuera de pantalla y usar una versión más liviana en equipos de gama baja.
