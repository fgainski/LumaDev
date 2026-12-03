// @ts-nocheck
// Portado del boceto HTML original. Pendiente: tipar de a poco (por eso el @ts-nocheck).
import type { Scope } from "./scope";

/** Fondo del hero: líneas onduladas que reaccionan al mouse. */
export function initWaves({ on, raf, IO, reduce }: Scope) {
  /* ---------- canvas: estelas ---------- */
  const cv = document.getElementById('waves'), ctx = cv.getContext('2d');
  let W = 0, H = 0, mouse = {x:.5, y:.5}, target = {x:.5, y:.5}, running = true;
  function resize(){
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function draw(t){
    ctx.clearRect(0, 0, W, H);
    mouse.x += (target.x - mouse.x) * .04;
    mouse.y += (target.y - mouse.y) * .04;
    const N = W < 700 ? 18 : 30, mx = mouse.x * W, sig = W * .14;
    for (let i = 0; i < N; i++){
      const p = i / (N - 1);
      const baseY = H * (.28 + p * .55);
      const amp = (24 + p * 70) * (.7 + mouse.y * .6);
      const f = .0016 + p * .0011;
      const ph = t * .00022 * (1 + p * .8) + i * .32;
      ctx.beginPath();
      for (let x = 0; x <= W + 8; x += 8){
        const pull = Math.exp(-((x - mx) * (x - mx)) / (2 * sig * sig)) * (mouse.y - .5) * -140 * (1 - Math.abs(p - .5));
        const y = baseY + Math.sin(x * f + ph) * amp + Math.sin(x * f * .45 - ph * 1.25) * amp * .55 + pull;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      const a = .06 + .36 * Math.pow(1 - Math.abs(p - .5) * 2, 2);
      ctx.strokeStyle = 'rgba(165,180,252,' + (a * .8).toFixed(3) + ')';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
  function loop(t){ if (running) draw(t); raf(loop); }
  resize();
  on(window, 'resize', resize);
  if (reduce) { draw(0); } else {
    raf(loop);
    IO(e => { running = e[0].isIntersecting; }).observe(document.querySelector('.hero'));
  }
  const hero = document.querySelector('.hero');
  on(hero, 'pointermove', e => {
    const r = hero.getBoundingClientRect();
    target.x = (e.clientX - r.left) / r.width;
    target.y = (e.clientY - r.top) / r.height;
  });
}
