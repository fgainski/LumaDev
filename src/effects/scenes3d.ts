// @ts-nocheck
// Portado del boceto HTML original. Pendiente: tipar de a poco (por eso el @ts-nocheck).
import * as THREE from "three";
import type { Scope } from "./scope";

// Mantener los colores como en el boceto original (three r128, sin gestión de color).
THREE.ColorManagement.enabled = false;

export type OrbState = { reveal: number; ready: boolean };
export type Beam = { p: number; vis: boolean; cvs: HTMLCanvasElement };

const renderers = [];
const track = (r) => { r.outputColorSpace = THREE.LinearSRGBColorSpace; renderers.push(r); return r; };

/** Esfera de partículas del hero. */
export function initOrb({ on, raf, IO, reduce, fine, signal }: Scope): OrbState {
  const O = { reveal: 1, ready: false };
  /* ---------- objeto 3D: esfera de partículas con anillos ---------- */
  (function initOrb(){
    const cvs = document.getElementById('orb');
    if (!THREE) { cvs.style.display = 'none'; return; }
    let renderer;
    try { renderer = track(new THREE.WebGLRenderer({canvas: cvs, alpha: true, antialias: true})); } catch (e) { cvs.style.display = 'none'; return; }
    const small = innerWidth < 760;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(35, 1, .1, 100); cam.position.z = 7.4;
    const group = new THREE.Group(); scene.add(group);
    const GOLD = 0xA5B4FC;

    const N = small ? 2400 : 4200, base = new Float32Array(N * 3), pos = new Float32Array(N * 3);
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = ga * i;
      base[i*3] = Math.cos(th) * r; base[i*3+1] = y; base[i*3+2] = Math.sin(th) * r;
    }
    pos.set(base);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const col = new Float32Array(N * 3), cA = new THREE.Color(0x38BDF8), cB = new THREE.Color(0x818CF8), cC = new THREE.Color(0x2DD4BF), tmp = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const t = (base[i*3+1] + 1) / 2 + base[i*3] * .15;
      if (t < .5) tmp.copy(cA).lerp(cB, Math.max(0, t) * 2); else tmp.copy(cB).lerp(cC, Math.min(1, (t - .5) * 2));
      col[i*3] = tmp.r; col[i*3+1] = tmp.g; col[i*3+2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pMat = new THREE.PointsMaterial({vertexColors: true, size: .022, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false});
    const pts = new THREE.Points(geo, pMat); pts.scale.setScalar(1.22); group.add(pts);

    const core = new THREE.Mesh(new THREE.SphereGeometry(.55, 32, 32), new THREE.MeshBasicMaterial({color: GOLD, transparent: true, opacity: .06, blending: THREE.AdditiveBlending, depthWrite: false}));
    group.add(core);

    const lineMats = [];
    const ring = (rad, op) => {
      const pts2 = new THREE.EllipseCurve(0, 0, rad, rad, 0, Math.PI * 2).getPoints(200).map(p => new THREE.Vector3(p.x, p.y, 0));
      const m = new THREE.LineBasicMaterial({color: GOLD, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false});
      m.userData.base = op; lineMats.push(m);
      return new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts2), m);
    };
    const dotGeo = new THREE.SphereGeometry(.04, 12, 12), dotMat = new THREE.MeshBasicMaterial({color: 0xFFFFFF, transparent: true});
    const rings = [[1.6, .45, 1.25, .35], [1.85, .28, -.45, 1.05], [2.08, .16, .95, -.75]].map(([r, op, rx, ry]) => {
      const pivot = new THREE.Group(); pivot.rotation.set(rx, ry, 0);
      const l = ring(r, op), d = new THREE.Mesh(dotGeo, dotMat);
      pivot.add(l); pivot.add(d); group.add(pivot);
      return {pivot, l, d, r};
    });

    let tx = 0, ty = 0, mx = 0, my = 0, near = 0, nearT = 0;
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(9, 9), sph = new THREE.Sphere(new THREE.Vector3(), 1.3);
    const hit = new THREE.Vector3(), hitL = new THREE.Vector3(), hitS = new THREE.Vector3(0, 0, 1);
    let push = 0;
    on(window, 'pointermove', e => {
      tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5;
      const rr = cvs.getBoundingClientRect();
      ndc.set((e.clientX - rr.left) / rr.width * 2 - 1, -((e.clientY - rr.top) / rr.height) * 2 + 1);
      const r = cvs.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const d = Math.hypot(e.clientX - cx, e.clientY - cy) / (r.width * .5);
      nearT = Math.max(0, 1 - d);
    }, {passive: true});

    const resize = () => { const w = cvs.clientWidth; renderer.setSize(w, w, false); };
    resize(); on(window, 'resize', resize);

    let visible = true;
    IO(e => { visible = e[0].isIntersecting; }).observe(cvs);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function frame(t) {
      raf(frame);
      if (!visible) return;
      const time = still ? 0 : t * .001;
      mx += (tx - mx) * .04; my += (ty - my) * .04; near += (nearT - near) * .05;
      const amp = .1 + near * .12;
      group.updateMatrixWorld(true);
      sph.radius = 1.22 * group.scale.x;
      ray.setFromCamera(ndc, cam);
      let pushT = 0;
      if (fine && ray.ray.intersectSphere(sph, hit)) { hitL.copy(hit); pts.worldToLocal(hitL); hitL.normalize(); hitS.lerp(hitL, .18).normalize(); pushT = 1; }
      push += (pushT - push) * .07;
      const hx = hitS.x, hy = hitS.y, hz = hitS.z;
      for (let i = 0; i < N; i++) {
        const bx = base[i*3], by = base[i*3+1], bz = base[i*3+2];
        const n = Math.sin(bx * 3 + time * 1.1) * Math.sin(by * 3.3 + time * .8) * Math.sin(bz * 2.7 + time * 1.3);
        const dx = bx - hx, dy = by - hy, dz = bz - hz, d2 = dx * dx + dy * dy + dz * dz;
        const bump = push > .01 ? Math.exp(-d2 / .06) * push * (.3 + Math.sin(time * 6 - d2 * 40) * .04) : 0;
        const k = 1 + n * amp + near * .06 + bump;
        pos[i*3] = bx * k; pos[i*3+1] = by * k; pos[i*3+2] = bz * k;
      }
      geo.attributes.position.needsUpdate = true;
      pts.rotation.y = time * .12; pts.rotation.x = Math.sin(time * .2) * .15;
      group.rotation.y = mx * .9; group.rotation.x = my * .6;
      rings.forEach((g, i) => {
        g.l.rotation.z = time * (.12 + i * .06) * (i % 2 ? -1 : 1);
        const a = time * (.45 + i * .18) * (i % 2 ? -1 : 1);
        g.d.position.set(Math.cos(a) * g.r, Math.sin(a) * g.r, 0);
      });
      const rv = O.reveal;
      group.scale.setScalar(.7 + rv * .3);
      pMat.opacity = .9 * rv; dotMat.opacity = rv; core.material.opacity = .06 * rv;
      lineMats.forEach(m => { m.opacity = m.userData.base * rv; });
      renderer.render(scene, cam);
    }
    raf(frame);
    O.ready = true;
  })();
  signal.addEventListener("abort", () => renderers.splice(0).forEach((r) => r.dispose()));
  return O;
}

/** Prisma de luz 3D de los capítulos. */
export function initBeams({ on, raf, IO, reduce, signal }: Scope): Beam[] {
  const beams = [];
  /* ---------- capítulos: prisma de luz 3D (estilo nk) ---------- */
  if (THREE) document.querySelectorAll('.beam').forEach(cvs => {
    let renderer;
    try { renderer = track(new THREE.WebGLRenderer({canvas: cvs, alpha: true, antialias: true})); } catch (e) { cvs.style.display = 'none'; return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 100); cam.position.z = 9;
    const g = new THREE.Group(); scene.add(g);
    const w = .6, h = 4.3, verts = [], cols = [];
    const cA = new THREE.Color(0x7DD3FC), cB = new THREE.Color(0x818CF8), cC = new THREE.Color(0x2DD4BF), tc = new THREE.Color();
    const colAt = y => { const t = (y / h) + .5; return t < .5 ? tc.copy(cA).lerp(cB, t * 2) : tc.copy(cB).lerp(cC, (t - .5) * 2); };
    const seg = (a, b) => { verts.push(...a, ...b); const c1 = colAt(a[1]).toArray(); const c2 = colAt(b[1]).toArray(); cols.push(...c1, ...c2); };
    const q = [[-w/2, -w/2], [w/2, -w/2], [w/2, w/2], [-w/2, w/2]];
    q.forEach(([x, z]) => seg([x, -h/2, z], [x, h/2, z]));
    for (let y = -h/2; y <= h/2 + .001; y += h / 22) for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; seg([a[0], y, a[1]], [b[0], y, b[1]]); }
    for (let y = -h/2; y < h/2 - .01; y += h / 11) { seg([-w/2, y, w/2], [w/2, y + h / 11, w/2]); seg([w/2, y, -w/2], [-w/2, y + h / 11, -w/2]); }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    lg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const lm = new THREE.LineBasicMaterial({vertexColors: true, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false});
    g.add(new THREE.LineSegments(lg, lm));
    const face = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), new THREE.MeshBasicMaterial({color: 0x5EEAD4, transparent: true, opacity: .07, blending: THREE.AdditiveBlending, depthWrite: false}));
    g.add(face);
    g.rotation.z = -.38;
    const size = () => { const s = cvs.clientWidth; renderer.setSize(s, s, false); };
    size(); on(window, 'resize', size);
    const st = {p: 0, vis: false, cvs, g, renderer, scene, cam};
    IO(e => { st.vis = e[0].isIntersecting; }).observe(cvs);
    beams.push(st);
  });
  if (beams.length) (function beamLoop(t){
    raf(beamLoop);
    const time = reduce ? 0 : t * .001;
    beams.forEach(b => {
      if (!b.vis) return;
      b.g.rotation.y = b.p * Math.PI * 1.6 + time * .25;
      b.g.rotation.z = -.38 + (b.p - .5) * .5;
      b.g.position.x = (b.p - .5) * 1.0;
      b.renderer.render(b.scene, b.cam);
    });
  })(0);
  signal.addEventListener("abort", () => renderers.splice(0).forEach((r) => r.dispose()));
  return beams;
}
