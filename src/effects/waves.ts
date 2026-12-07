import * as THREE from "three";
import type { Scope } from "./scope";
import { canDraw } from "./scenes3d";

/**
 * Fondo del hero: líneas onduladas que reaccionan al mouse.
 *
 * Se dibujan con WebGL. En Canvas 2D, Firefox teselaba en la CPU los ~30 trazos de ~240 puntos en
 * cada cuadro: en el perfil era lo que más consumía de toda la página (más de un tercio de un núcleo).
 * La fórmula es la misma de antes, pero calculada en el vertex shader. Si no hay WebGL, queda el 2D.
 */

const STEP = 8; // px entre puntos de cada línea
const MAX_W = 4096; // ancho máximo que cubre la geometría
const COLOR = [165, 180, 252];

const lineCount = (W: number) => (W < 700 ? 18 : 30);
const lineAlpha = (p: number) => (0.06 + 0.36 * Math.pow(1 - Math.abs(p - 0.5) * 2, 2)) * 0.8;

type Mouse = { x: number; y: number };
type Painter = { resize: () => void; draw: (t: number, m: Mouse) => void; dispose: () => void };

const VERT = /* glsl */ `
uniform float uW, uH, uT, uMx, uMy, uP, uI;
varying float vFade;
void main() {
  float x = position.x;
  float baseY = uH * (.28 + uP * .55);
  float amp = (24. + uP * 70.) * (.7 + uMy * .6);
  float f = .0016 + uP * .0011;
  float ph = uT * (1. + uP * .8) + uI * .32;
  float sig = uW * .14, dx = x - uMx * uW;
  float pull = exp(-(dx * dx) / (2. * sig * sig)) * (uMy - .5) * -140. * (1. - abs(uP - .5));
  float y = baseY + sin(x * f + ph) * amp + sin(x * f * .45 - ph * 1.25) * amp * .55 + pull;
  vFade = 1. - smoothstep(uH * .72, uH * .97, y); // se disuelven antes del borde de abajo del hero
  gl_Position = vec4(x / uW * 2. - 1., 1. - y / uH * 2., 0., 1.);
}`;
const FRAG = /* glsl */ `
uniform float uA;
varying float vFade;
void main() { gl_FragColor = vec4(${COLOR.map((c) => (c / 255).toFixed(4)).join(", ")}, uA * vFade); }`;

function makeGL(cv: HTMLCanvasElement): Painter | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  const scene = new THREE.Scene(), cam = new THREE.Camera();
  const shared = { uW: { value: 1 }, uH: { value: 1 }, uT: { value: 0 }, uMx: { value: 0.5 }, uMy: { value: 0.5 } };

  // Una sola geometría (x = 0, 8, 16, … px) compartida por todas las líneas; el resto lo hace el shader.
  const xs = new Float32Array((Math.ceil(MAX_W / STEP) + 2) * 3);
  for (let i = 0; i < xs.length / 3; i++) xs[i * 3] = i * STEP;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(xs, 3));

  const lines = Array.from({ length: lineCount(Infinity) }, (_, i) => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG,
      uniforms: { ...shared, uP: { value: 0 }, uI: { value: i }, uA: { value: 0 } },
      transparent: true, depthTest: false, depthWrite: false,
    });
    const line = new THREE.Line(geo, mat);
    line.frustumCulled = false;
    scene.add(line);
    return line;
  });

  return {
    resize() {
      const W = cv.clientWidth, H = cv.clientHeight, N = lineCount(W);
      renderer.setSize(W, H, false);
      shared.uW.value = Math.max(1, W); shared.uH.value = Math.max(1, H);
      geo.setDrawRange(0, Math.floor((W + STEP) / STEP) + 1);
      // Una línea WebGL mide 1 píxel físico; en 2D medía 1 px CSS. Se compensa con más opacidad.
      const k = renderer.getPixelRatio();
      lines.forEach((l, i) => {
        l.visible = i < N;
        const p = i / (N - 1), u = (l.material as THREE.ShaderMaterial).uniforms;
        u.uP.value = p; u.uA.value = Math.min(1, lineAlpha(p) * k);
      });
    },
    draw(t, m) {
      shared.uT.value = t * 0.00022; shared.uMx.value = m.x; shared.uMy.value = m.y;
      renderer.render(scene, cam);
    },
    dispose() {
      lines.forEach((l) => (l.material as THREE.Material).dispose());
      geo.dispose();
      renderer.dispose();
    },
  };
}

/** Respaldo sin WebGL: el dibujo original en Canvas 2D. */
function make2D(cv: HTMLCanvasElement): Painter | null {
  const ctx = cv.getContext("2d");
  if (!ctx) return null;
  let W = 0, H = 0;
  return {
    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    draw(t, m) {
      ctx.clearRect(0, 0, W, H);
      const N = lineCount(W), mx = m.x * W, sig = W * 0.14;
      for (let i = 0; i < N; i++) {
        const p = i / (N - 1);
        const baseY = H * (0.28 + p * 0.55);
        const amp = (24 + p * 70) * (0.7 + m.y * 0.6);
        const f = 0.0016 + p * 0.0011;
        const ph = t * 0.00022 * (1 + p * 0.8) + i * 0.32;
        ctx.beginPath();
        for (let x = 0; x <= W + STEP; x += STEP) {
          const pull = Math.exp(-((x - mx) * (x - mx)) / (2 * sig * sig)) * (m.y - 0.5) * -140 * (1 - Math.abs(p - 0.5));
          const y = baseY + Math.sin(x * f + ph) * amp + Math.sin(x * f * 0.45 - ph * 1.25) * amp * 0.55 + pull;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${COLOR.join(",")},${lineAlpha(p).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    },
    dispose() {},
  };
}

export function initWaves({ on, raf, IO, reduce, signal }: Scope) {
  const cv = document.getElementById("waves") as HTMLCanvasElement | null;
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!cv || !hero) return;
  const painter = makeGL(cv) ?? make2D(cv);
  if (!painter) return;
  signal.addEventListener("abort", () => painter.dispose(), { once: true });

  const mouse: Mouse = { x: 0.5, y: 0.5 }, target: Mouse = { x: 0.5, y: 0.5 };
  let running = true, lastT = 0;
  const draw = (t: number) => {
    lastT = t;
    mouse.x += (target.x - mouse.x) * 0.04;
    mouse.y += (target.y - mouse.y) * 0.04;
    painter.draw(t, mouse);
  };

  painter.resize();
  on(window, "resize", () => { painter.resize(); draw(lastT); });
  on(hero, "pointermove", (e) => {
    const r = hero.getBoundingClientRect(), pe = e as PointerEvent;
    target.x = (pe.clientX - r.left) / r.width;
    target.y = (pe.clientY - r.top) / r.height;
  });

  if (reduce) { draw(0); return; }
  IO((e) => { running = e[0].isIntersecting; }).observe(hero);
  // Comparte el reparto de cuadros con el orbe y el prisma (ver canDraw en scenes3d.ts).
  let lastDraw = -Infinity;
  const loop = (t: number) => {
    raf(loop);
    if (!running || !canDraw(t, lastDraw)) return;
    lastDraw = t;
    draw(t);
  };
  raf(loop);
}
