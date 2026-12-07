// @ts-nocheck
// Portado del boceto HTML original. Pendiente: tipar de a poco (por eso el @ts-nocheck).
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { zoomState } from "@/lib/bus";
import type { Scope } from "./scope";

/** Zoom a través de "TU MARCA": arma el texto y calcula el punto de entrada (el palo de la T). */
export function initZoomLayout({ on, signal }: Scope) {
  let zoom = null;
  /* ---------- zoom a través de "TU MARCA" ---------- */
  const zText = document.getElementById('zText'), zG = document.getElementById('zG'), zStem = document.getElementById('zStem');
  if (zText) {
    const zSec = document.querySelector('.zoom'), zScene = zSec.querySelector('.zoom-scene'), zHint = zSec.querySelector('.zoom-hint'), zCover = zSec.querySelector('.zoom-cover');
    const Z = {p: 0, fx: 0, fy: 0, cx: 0, cy: 0};
    // Firefox no mide (getBBox) elementos dentro de una <mask>, porque no se dibujan por sí mismos.
    // Medimos sobre una copia invisible del texto, fuera de la máscara, y copiamos el resultado.
    const zM = zText.cloneNode(true);
    zM.removeAttribute('id'); zM.setAttribute('class', 'zoom-measure'); zM.setAttribute('opacity', '0'); zM.setAttribute('aria-hidden', 'true');
    zSec.querySelector('.zoom-svg').appendChild(zM);
    signal.addEventListener('abort', () => zM.remove(), {once: true});
    const layoutZ = () => {
      const W = zSec.clientWidth, H = zSec.clientHeight;
      zM.setAttribute('font-size', 100); zM.setAttribute('x', 0); zM.setAttribute('y', 0); zG.setAttribute('transform', '');
      const bb = zM.getBBox();
      if (!bb.width) return; // todavía sin medidas (p. ej. sección oculta): se reintenta al cargar la fuente o redimensionar
      // en celular la palabra ocupa un poco menos de ancho, así no arranca pegada a los bordes
      const fs = Math.min(100 * (W * (W < 900 ? .8 : .9)) / bb.width, H * .42);
      zM.setAttribute('font-size', fs);
      const b2 = zM.getBBox();
      zM.setAttribute('x', W / 2 - (b2.x + b2.width / 2));
      zM.setAttribute('y', H / 2 - (b2.y + b2.height / 2));
      for (const a of ['font-size', 'x', 'y']) zText.setAttribute(a, zM.getAttribute(a));
      // foco: el centro del palo de la "T"
      // medimos el palo de la "T" dibujándola en un canvas
      const st = zM.getStartPositionOfChar(0), x0 = st.x, base = st.y;
      const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
      const font = `800 ${fs}px "Inter Tight", sans-serif`;
      ctx.font = font;
      const m = ctx.measureText('T'), L = Math.ceil(m.actualBoundingBoxLeft) + 2, A = Math.ceil(m.actualBoundingBoxAscent);
      cv.width = Math.ceil(m.actualBoundingBoxLeft + m.actualBoundingBoxRight) + 4; cv.height = A + 4;
      ctx.font = font; ctx.fillStyle = '#000'; ctx.fillText('T', L, A + 2);
      const row = Math.round(A * .65) + 2, data = ctx.getImageData(0, row, cv.width, 1).data;
      let a0 = -1, a1 = -1;
      for (let x = 0; x < cv.width; x++) if (data[x * 4 + 3] > 200) { if (a0 < 0) a0 = x; a1 = x; }
      const sl = x0 + (a0 - L), sr = x0 + (a1 - L), top = base - A * .7, bot = base - 1;
      if (a0 >= 0) { zStem.setAttribute('x', sl + 1.5); zStem.setAttribute('width', Math.max(0, sr - sl - 3)); zStem.setAttribute('y', top); zStem.setAttribute('height', bot - top); }
      Z.fx = a0 >= 0 ? (sl + sr) / 2 : x0 + m.width / 2;
      Z.fy = base - A * .38;
      Z.cx = W / 2; Z.cy = H / 2;
      drawZ();
      // Chrome no siempre repinta una máscara cuando cambia su contenido (p. ej. al llegar la fuente):
      // reenganchar la máscara fuerza a que el texto se recorte de nuevo.
      if (zCover) { zCover.removeAttribute('mask'); zCover.getBoundingClientRect(); zCover.setAttribute('mask', 'url(#zMask)'); }
    };
    const drawZ = () => {
      zoomState.p = Z.p;
      const p = Z.p, e = p * p * (.4 + .6 * p), m = Math.min(1, p * 1.6), em = 1 - Math.pow(1 - m, 3);
      const sc = 1 + e * 170;
      const px = Z.fx + (Z.cx - Z.fx) * em, py = Z.fy + (Z.cy - Z.fy) * em;
      zG.setAttribute('transform', `translate(${px} ${py}) scale(${sc}) translate(${-Z.fx} ${-Z.fy})`);
    };
    // La fuente (Inter Tight 800, de @fontsource) se descarga recién cuando algo la usa, así que
    // `document.fonts.ready` puede resolverse antes de que exista y el texto se mediría con la
    // fuente de reserva (descentrado). Pedimos esa fuente explícitamente y volvemos a medir al llegar.
    const relayout = () => { if (!signal.aborted) { layoutZ(); ScrollTrigger.refresh(); } };
    if (document.fonts) {
      document.fonts.load('800 100px "Inter Tight"', 'TU MARCA').then(relayout, relayout);
      on(document.fonts, 'loadingdone', () => { if (!signal.aborted) layoutZ(); });
    }
    on(window, 'resize', layoutZ);
    layoutZ();
    zoom = {Z, drawZ, zSec, zScene, zHint};
  }
  return zoom;
}
