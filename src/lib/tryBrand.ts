/** Datos de "Probá tu marca": rubros, paletas y estilos de la vista previa. */

export type Rubro = { n: string; k: string; sub: string; cta: string; nav: string[]; cards: string[] };
export type Color = { n: string; bg: string; ink: string; ac: string; ac2: string };
export type Estilo = { n: string; w: number; max: number };

export const RUBROS: Record<string, Rubro> = {
  gastro: { n: "Gastronomía", k: "Cocina de autor", sub: "Mirá la carta, reservá tu mesa y pedí online sin vueltas.", cta: "Reservar mesa", nav: ["Carta", "Reservas", "Nosotros"], cards: ["La carta", "Reservas", "Delivery"] },
  moda: { n: "Moda", k: "Nueva colección", sub: "Prendas pensadas para durar. Envíos a todo el país.", cta: "Ver colección", nav: ["Colección", "Tienda", "Contacto"], cards: ["Temporada", "Más vendidos", "Envíos"] },
  salud: { n: "Salud y bienestar", k: "Cuidarte es lo primero", sub: "Atención personalizada y turnos online cuando los necesites.", cta: "Pedir turno", nav: ["Servicios", "Turnos", "Equipo"], cards: ["Servicios", "Turnos online", "Equipo"] },
  prof: { n: "Servicios profesionales", k: "Estudio y asesoría", sub: "Soluciones claras para tu negocio, con acompañamiento real.", cta: "Agendar reunión", nav: ["Servicios", "Casos", "Contacto"], cards: ["Asesoría", "Casos", "Contacto"] },
  inmo: { n: "Inmobiliaria", k: "Tu próximo hogar", sub: "Propiedades en venta y alquiler, con tasaciones sin cargo.", cta: "Ver propiedades", nav: ["Propiedades", "Tasaciones", "Contacto"], cards: ["Venta", "Alquiler", "Tasaciones"] },
  comercio: { n: "Comercio", k: "Todo en un lugar", sub: "Productos, promos y atención directa por WhatsApp.", cta: "Ver productos", nav: ["Productos", "Promos", "Contacto"], cards: ["Productos", "Promos", "Envíos"] },
};

export const COLORES: Record<string, Color> = {
  ambar: { n: "Ámbar", bg: "#1A1206", ink: "#FFF4E0", ac: "#F5A524", ac2: "#FF7A1A" },
  coral: { n: "Coral", bg: "#FFF1EC", ink: "#2A0F0A", ac: "#FF5A3C", ac2: "#FFB199" },
  bosque: { n: "Bosque", bg: "#0E1A14", ink: "#E8F5EC", ac: "#4ADE80", ac2: "#A3E635" },
  oceano: { n: "Océano", bg: "#07131F", ink: "#E6F4FF", ac: "#38BDF8", ac2: "#5EEAD4" },
  lavanda: { n: "Lavanda", bg: "#F4F0FF", ink: "#1E1336", ac: "#8B5CF6", ac2: "#F0ABFC" },
  grafito: { n: "Grafito", bg: "#F2F1EC", ink: "#121212", ac: "#121212", ac2: "#8A8A85" },
};

/** w = ancho promedio de cada letra (para ajustar el tamaño del título), max = tamaño máximo en cqw. */
export const ESTILOS: Record<string, Estilo> = {
  moderno: { n: "Moderno", w: 0.6, max: 11 },
  elegante: { n: "Elegante", w: 0.44, max: 12.5 },
  audaz: { n: "Audaz", w: 0.43, max: 13 },
};

export const NOMBRES_EJEMPLO = ["Café Aurora", "Lumbre Bistró", "Casa Olivo", "Nómade Studio", "Kiné Vital", "Barrio Verde", "Sastrería Norte", "Punto Raíz", "Mística Deco", "Estudio Faro"];

export const slug = (t: string) =>
  (t || "tumarca").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "") || "tumarca";
