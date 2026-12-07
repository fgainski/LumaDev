import type { Metadata, Viewport } from "next";

// Fuentes servidas desde el propio sitio (sin depender de Google Fonts).
import "@fontsource/inter-tight/300.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/700.css";
import "@fontsource/inter-tight/800.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/anton/400.css";
import "@/app/globals.css";

import { SITE_URL } from "@/lib/config";
import { getDict, homePath, type Lang } from "@/i18n";

/** Título, descripción e imagen para compartir de cada idioma (los textos están en src/i18n). */
export function buildMetadata(lang: Lang): Metadata {
  const t = getDict(lang).meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    // le avisa a Google que hay una versión en cada idioma
    alternates: { canonical: homePath(lang), languages: { "es-AR": homePath("es"), en: homePath("en"), "x-default": homePath("es") } },
    openGraph: {
      title: t.title,
      description: t.shareDescription,
      type: "website",
      siteName: "LumaDev",
      locale: t.ogLocale,
      url: homePath(lang),
      images: [{ url: t.ogImage, width: 1200, height: 630, alt: t.title }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.shareDescription, images: [t.ogImage] },
  };
}

export const viewport: Viewport = {
  themeColor: "#07080F",
  width: "device-width",
  initialScale: 1,
};

/**
 * <html> con el idioma correcto.
 * suppressHydrationWarning: en /en un script cambia `lang` a "en" antes de que cargue React
 * (el <html> lo arma este layout general), así que es esperable que no coincida con el del servidor.
 */
export function Html({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={getDict(lang).htmlLang} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
