import type { NextConfig } from "next";

// Exportación estática: `npm run build` genera la carpeta `out/` lista para subir
// a cualquier hosting (Vercel, Netlify, Hostinger, etc.).
// Cache Components y Partial Prefetching no son compatibles con `output: "export"`.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // En desarrollo, StrictMode monta los efectos dos veces; las animaciones se limpian bien,
  // pero lo dejamos apagado para que `npm run dev` se comporte igual que producción.
  reactStrictMode: false,
};

export default nextConfig;
