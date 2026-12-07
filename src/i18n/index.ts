import { es, type Dict } from "./es";
import { en } from "./en";

export type Lang = "es" | "en";
export type { Dict };

export const LANGS: Lang[] = ["es", "en"];
const DICTS: Record<Lang, Dict> = { es, en };

/** Textos del idioma pedido. */
export const getDict = (lang: Lang): Dict => DICTS[lang];

/** Ruta de la home en cada idioma. */
export const homePath = (lang: Lang) => DICTS[lang].path;

/** Reemplaza {clave} por su valor: fill("Hola {name}", { name: "Ana" }). */
export const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
