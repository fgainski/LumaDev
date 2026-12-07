/**
 * Datos de "Probá tu marca": colores y estilos de la vista previa.
 * Los nombres y textos de cada rubro, color y estilo están en src/i18n (es.ts / en.ts).
 */

export type Color = { bg: string; ink: string; ac: string; ac2: string };
export type Estilo = { w: number; max: number };

/** Rubros disponibles (el orden es el de los botones). */
export const RUBRO_IDS = ["gastro", "moda", "salud", "prof", "inmo", "comercio"];

export const COLORES: Record<string, Color> = {
  ambar: { bg: "#1A1206", ink: "#FFF4E0", ac: "#F5A524", ac2: "#FF7A1A" },
  coral: { bg: "#FFF1EC", ink: "#2A0F0A", ac: "#FF5A3C", ac2: "#FFB199" },
  bosque: { bg: "#0E1A14", ink: "#E8F5EC", ac: "#4ADE80", ac2: "#A3E635" },
  oceano: { bg: "#07131F", ink: "#E6F4FF", ac: "#38BDF8", ac2: "#5EEAD4" },
  lavanda: { bg: "#F4F0FF", ink: "#1E1336", ac: "#8B5CF6", ac2: "#F0ABFC" },
  grafito: { bg: "#F2F1EC", ink: "#121212", ac: "#121212", ac2: "#8A8A85" },
};

/** w = ancho promedio de cada letra (para ajustar el tamaño del título), max = tamaño máximo en cqw. */
export const ESTILOS: Record<string, Estilo> = {
  moderno: { w: 0.6, max: 11 },
  elegante: { w: 0.44, max: 12.5 },
  audaz: { w: 0.43, max: 13 },
};

/** Nombre → dominio de ejemplo sin acentos ni espacios ("Café Aurora" → "cafeaurora"). */
export const slug = (t: string, fallback = "tumarca") =>
  (t || fallback).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "") || fallback;
