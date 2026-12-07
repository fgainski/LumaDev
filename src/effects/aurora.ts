import type { Scope } from "./scope";

/**
 * Aurora del fondo: cuatro manchas de luz que se mueven despacio y cambian de tono con el scroll.
 *
 * Antes eran cuatro <i> gigantes con radial-gradient animados por CSS más un `filter: hue-rotate`
 * atado al scroll: el navegador tenía que volver a pintar la pantalla entera en cada cuadro.
 * Ahora se dibujan en un canvas a 1/8 de resolución (son degradados difusos, ampliados se ven igual)
 * y el cambio de tono se aplica a los colores, no como filtro.
 */

// Tamaños y posiciones en vw/vh, como en el CSS original.
type Key = { x: number; y: number; s: number }; // translate en vw / vh, y escala
type Blob = {
  size: number; // vw
  left: (vw: number, vh: number) => number; // px
  top: (vw: number, vh: number) => number; // px
  rgb: [number, number, number];
  alpha: number;
  keys: [Key, Key, Key]; // 0%, 50%, 100%
  dur: number; // s
  delay: number; // s (negativo = empieza adelantado)
  reverse: boolean;
};

const AU1: [Key, Key, Key] = [{ x: 0, y: 0, s: 1 }, { x: 14, y: 10, s: 1.15 }, { x: 4, y: 22, s: 0.95 }];
const AU2: [Key, Key, Key] = [{ x: 0, y: 0, s: 1 }, { x: -16, y: 14, s: 1.2 }, { x: -6, y: -6, s: 1 }];
const AU3: [Key, Key, Key] = [{ x: 0, y: 0, s: 1 }, { x: -12, y: -14, s: 1.1 }, { x: 10, y: -4, s: 1.2 }];

const BLOBS: Blob[] = [
  { size: 70, left: (vw) => -18 * vw, top: (vw) => -28 * vw, rgb: [99, 102, 241], alpha: 0.42, keys: AU1, dur: 24, delay: 0, reverse: false },
  { size: 60, left: (vw) => 60 * vw, top: (_, vh) => 5 * vh, rgb: [20, 184, 166], alpha: 0.32, keys: AU2, dur: 28, delay: 0, reverse: false },
  { size: 58, left: (vw) => 18 * vw, top: (vw, vh) => 100 * vh - 26 * vw, rgb: [56, 189, 248], alpha: 0.3, keys: AU3, dur: 32, delay: 0, reverse: false },
  { size: 40, left: (vw) => 40 * vw, top: (_, vh) => 20 * vh, rgb: [59, 130, 246], alpha: 0.22, keys: AU1, dur: 36, delay: -10, reverse: true },
];

const SCALE = 1 / 8; // resolución del canvas respecto de la pantalla
const HUE_END = -25; // grados de hue-rotate al llegar al final de la página

const ease = (t: number) => t * t * (3 - 2 * t); // ~ ease-in-out de CSS
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Matriz de hue-rotate de la spec de filtros CSS, aplicada a un color. */
function hueRotate([r, g, b]: [number, number, number], deg: number): [number, number, number] {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const R = (0.213 + c * 0.787 - s * 0.213) * r + (0.715 - c * 0.715 - s * 0.715) * g + (0.072 - c * 0.072 + s * 0.928) * b;
  const G = (0.213 - c * 0.213 + s * 0.143) * r + (0.715 + c * 0.285 + s * 0.14) * g + (0.072 - c * 0.072 - s * 0.283) * b;
  const B = (0.213 - c * 0.213 - s * 0.787) * r + (0.715 - c * 0.715 + s * 0.715) * g + (0.072 + c * 0.928 + s * 0.072) * b;
  const k = (v: number) => Math.round(Math.min(255, Math.max(0, v)));
  return [k(R), k(G), k(B)];
}

/** Posición de una animación CSS `infinite alternate` con keyframes en 0/50/100%. */
function sample(b: Blob, t: number): Key {
  let u = ((t + b.delay) / b.dur) % 2;
  if (u < 0) u += 2;
  if (u > 1) u = 2 - u;
  if (b.reverse) u = 1 - u;
  const [k0, k1, k2] = b.keys;
  const [a, z, f] = u < 0.5 ? [k0, k1, ease(u / 0.5)] : [k1, k2, ease((u - 0.5) / 0.5)];
  return { x: lerp(a.x, z.x, f), y: lerp(a.y, z.y, f), s: lerp(a.s, z.s, f) };
}

/**
 * Grano de película: una textura de ruido generada una sola vez. Dibujar una imagen fija sale
 * casi gratis; el SVG con feTurbulence (y moverlo) obligaba a recomponer toda la pantalla.
 */
export function initGrain() {
  const el = document.querySelector<HTMLElement>(".grain");
  if (!el) return;
  const N = 200, c = document.createElement("canvas");
  c.width = c.height = N;
  const x = c.getContext("2d");
  if (!x) return;
  const img = x.createImageData(N, N), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    d[i] = Math.random() * 255; d[i + 1] = Math.random() * 255; d[i + 2] = Math.random() * 255;
    d[i + 3] = 90 + Math.random() * 90; // ~ la transparencia media del feTurbulence original
  }
  x.putImageData(img, 0, 0);
  el.style.backgroundImage = `url(${c.toDataURL()})`;
}

export function initAurora({ on, raf, reduce }: Scope) {
  initGrain();
  const cv = document.querySelector<HTMLCanvasElement>(".aurora canvas");
  const ctx = cv?.getContext("2d");
  if (!cv || !ctx) return;

  let W = 0, H = 0;
  const resize = () => {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.max(1, Math.ceil(W * SCALE)); cv.height = Math.max(1, Math.ceil(H * SCALE));
  };

  const draw = (time: number) => {
    const vw = innerWidth / 100, vh = innerHeight / 100;
    const max = document.documentElement.scrollHeight - innerHeight;
    const hue = max > 0 ? HUE_END * Math.min(1, Math.max(0, scrollY / max)) : 0;
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (const b of BLOBS) {
      const k = reduce ? b.keys[0] : sample(b, time);
      const size = b.size * vw;
      const cx = b.left(vw, vh) + size / 2 + k.x * vw;
      const cy = b.top(vw, vh) + size / 2 + k.y * vh;
      // radial-gradient(circle, ...) llega hasta la esquina más lejana: radio = lado·√2/2; el color se apaga al 62%
      const r = size * Math.SQRT1_2 * 0.62 * k.s;
      const [R, G, B] = hueRotate(b.rgb, hue);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, `rgba(${R},${G},${B},${b.alpha})`);
      g.addColorStop(1, `rgba(${R},${G},${B},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    }
  };

  resize();
  on(window, "resize", () => { resize(); draw(performance.now() / 1000); });

  if (reduce) {
    draw(0);
    on(window, "scroll", () => draw(0), { passive: true });
    return;
  }

  // Se mueve muy despacio: con ~30 cuadros por segundo alcanza y sobra.
  let last = -1;
  const loop = (t: number) => {
    raf(loop);
    if (t - last < 32) return;
    last = t;
    draw(t / 1000);
  };
  raf(loop);
}
