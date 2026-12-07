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
import "./globals.css";

import { SITE_URL } from "@/lib/config";

const title = "LumaDev — Hacé realidad tu marca";
const description = "Marca, webs con movimiento y herramientas que trabajan por vos, para emprendimientos y pymes que no quieren verse como todas.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description:
    "LumaDev: identidad de marca, webs animadas, tiendas online, turnos y asistentes con IA para emprendimientos y pymes. Landings, webs completas, rediseños y mantenimiento.",
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "LumaDev",
    locale: "es_AR",
    url: "/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#07080F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
