import { buildMetadata } from "@/lib/site";

// Versión en inglés, en "/en": título, descripción e imagen para compartir en inglés.
export const metadata = buildMetadata("en");

export default function EnLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {/* marca la página como inglés (el <html> lo arma el layout general) */}
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="en"' }} />
      {children}
    </>
  );
}
