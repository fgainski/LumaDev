import type { Scope } from "./scope";

/**
 * Piso de grilla en perspectiva (hero, "Diseño que brilla" y CTA).
 *
 * El CSS original es un plano gigante con `rotateX(74deg)` dentro de un contenedor con `perspective`
 * y `mask-image`: Firefox tiene que recomponer ese plano 3D en cada cuadro y es lo que más pesaba.
 * Acá se dibuja la misma grilla en un canvas 2D con la misma proyección, calculada a mano.
 * Si no hay canvas, queda el piso de CSS como respaldo.
 */

const TILT = (74 * Math.PI) / 180; // rotateX del plano
const DIST = 360; // perspective del contenedor
const CELL = 64; // tamaño de cada celda
const PLANE = 2.6; // alto del plano respecto del contenedor (height: 260%)
const PERIOD = 3; // s que tarda en avanzar una celda
const FADE_END = 0.55; // mask-image: transparente arriba, opaco desde el 55%
const BOTTOM_START = 0.5; // con data-fade-bottom: desde acá se disuelve hasta el borde de abajo
const COLOR = "rgba(165,180,252,.28)";

export function initFloors({ on, raf, IO, reduce }: Scope) {
  document.querySelectorAll<HTMLElement>(".floor").forEach((floor) => {
    const cv = document.createElement("canvas");
    // Las líneas verticales no se mueven: se dibujan una sola vez (al redimensionar) en un canvas aparte,
    // ya con el desvanecido aplicado. En cada cuadro solo se copia esa imagen y se agregan las horizontales.
    // Antes se rellenaba un trazado de trapecios y se aplicaba el degradé en cada cuadro (caro en Firefox).
    const still = document.createElement("canvas");
    const ctx = cv.getContext("2d"), sctx = still.getContext("2d");
    if (!ctx || !sctx) return;
    cv.setAttribute("aria-hidden", "true");
    floor.appendChild(cv);
    floor.classList.add("cv");

    let W = 0, H = 0, dpr = 1, visible = false;

    // Proyección de un punto del plano. X: horizontal desde el centro; Y: hacia arriba desde el borde
    // de abajo (negativo = más lejos). Devuelve [x, y, escala] en coordenadas del contenedor.
    const cos = Math.cos(TILT), sin = Math.sin(TILT);
    const project = (X: number, Y: number): [number, number, number] => {
      const k = DIST / (DIST - Y * sin);
      return [W / 2 + X * k, (H + Y * cos) * k, k];
    };
    // Con data-fade-bottom (piso del hero) la grilla también se disuelve hacia abajo, para que no se
    // corte en seco contra la sección siguiente.
    const fadeBottom = floor.hasAttribute("data-fade-bottom");
    // opacidad del desvanecido (antes era mask-image): 0 arriba, 1 desde el 55% del alto y, si corresponde,
    // de nuevo a 0 en el borde de abajo
    const smooth = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
    const fade = (y: number) => {
      const top = Math.max(0, Math.min(1, y / (FADE_END * H)));
      return fadeBottom ? top * (1 - smooth((y - BOTTOM_START * H) / ((1 - BOTTOM_START) * H))) : top;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = floor.clientWidth; H = floor.clientHeight;
      cv.width = still.width = Math.max(1, Math.round(W * dpr));
      cv.height = still.height = Math.max(1, Math.round(H * dpr));
      // líneas verticales: trapecios de 1px de ancho que se afinan con la distancia
      const P = H * PLANE;
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sctx.globalCompositeOperation = "source-over";
      sctx.clearRect(0, 0, W, H);
      sctx.fillStyle = COLOR;
      sctx.beginPath();
      for (let x = 0; x <= W; x += CELL) {
        const X = x - W / 2;
        const [ax, ay, ak] = project(X, -P), [bx, by, bk] = project(X, 0);
        sctx.moveTo(ax, ay); sctx.lineTo(ax + ak, ay); sctx.lineTo(bx + bk, by); sctx.lineTo(bx, by); sctx.closePath();
      }
      sctx.fill();
      const g = sctx.createLinearGradient(0, 0, 0, H);
      for (let i = 0; i <= 20; i++) g.addColorStop(i / 20, `rgba(0,0,0,${fade((i / 20) * H).toFixed(3)})`);
      sctx.globalCompositeOperation = "destination-in";
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, W, H);
    };

    const draw = (time: number) => {
      const P = H * PLANE, shift = ((time / PERIOD) % 1) * CELL; // translateY de la animación
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(still, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = COLOR;
      // líneas horizontales: franjas de 1px en el plano, una cada CELL desde el borde de arriba
      for (let e = 0; e <= P; e += CELL) {
        const Y = e - P + shift;
        if (Y > 0) break;
        const [, y0, k] = project(0, Y), [, y1] = project(0, Math.min(0, Y + 1));
        const a = fade(y0);
        if (a <= 0) continue;
        const half = (W / 2) * k;
        ctx.globalAlpha = a;
        ctx.fillRect(W / 2 - half, y0, half * 2, Math.max(y1 - y0, 0.25));
      }
      ctx.globalAlpha = 1;
    };

    resize();
    on(window, "resize", () => { resize(); draw(performance.now() / 1000); });
    draw(0);
    if (reduce) return;

    IO((e) => { visible = e[0].isIntersecting; }).observe(floor);
    // Avanza una celda cada 3 s: ~30 cuadros por segundo alcanzan para que se vea fluido.
    let last = -1;
    const loop = (t: number) => {
      raf(loop);
      if (!visible || t - last < 32) return;
      last = t;
      draw(t / 1000);
    };
    raf(loop);
  });
}
