import { buildMetadata, Html } from "@/lib/site";

// Layout general. La versión en español es la principal ("/"); la de inglés está en app/en.
// Los textos de cada idioma están en src/i18n.
export const metadata = buildMetadata("es");
export { viewport } from "@/lib/site";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Html lang="es">{children}</Html>;
}
