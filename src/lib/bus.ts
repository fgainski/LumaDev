/**
 * Pequeño "bus" compartido entre componentes y animaciones
 * (por ejemplo, para que Luma reaccione a lo que pasa en otras secciones).
 */
import type Lenis from "lenis";

/** Progreso (0 a 1) del zoom de "TU MARCA". Lo escribe el efecto del zoom y lo lee Luma. */
export const zoomState = { p: 0 };

/** Instancia del scroll suave, para poder hacer scrollTo desde cualquier componente. */
let lenisRef: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenisRef = l;
};
export const getLenis = () => lenisRef;

/** Scroll suave a un destino (número de px o selector). */
export const scrollToTarget = (target: number | string) => {
  if (lenisRef) lenisRef.scrollTo(target as never);
  else if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
};

export type TryBrandCause = "name" | "rubro" | "color" | "estilo" | "shuffle" | "wa";
export type TryBrandDetail = {
  cause: TryBrandCause;
  st: { name: string; rubro: string; color: string; estilo: string };
};

export const TB_EVENT = "tb:change";
export const emitTryBrand = (detail: TryBrandDetail) =>
  document.dispatchEvent(new CustomEvent<TryBrandDetail>(TB_EVENT, { detail }));
