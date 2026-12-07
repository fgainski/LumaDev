// @ts-nocheck
// Portado del boceto HTML original. Pendiente: tipar de a poco (por eso el @ts-nocheck).
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { setLenis } from "@/lib/bus";
import type { Scope } from "./scope";
import type { OrbState, Beam } from "./scenes3d";

gsap.registerPlugin(ScrollTrigger);

type Deps = { O: OrbState; beams: Beam[]; zoom: ReturnType<typeof import("./zoom").initZoomLayout> };

/** Todas las animaciones con GSAP: intro, scroll suave, secciones fijas, revelados, cursor. */
export function initMotion({ on, raf, IO, every, after, reduce, fine, signal }: Scope, { O, beams, zoom }: Deps) {
  const tick = (fn) => { gsap.ticker.add(fn); signal.addEventListener('abort', () => gsap.ticker.remove(fn)); };
  const loader = document.getElementById('loader');
  const hero = document.querySelector('.hero');
  let lenis = null;
  signal.addEventListener('abort', () => { if (lenis) { lenis.destroy(); setLenis(null); } });
  if (!gsap || !ScrollTrigger || reduce) {
    loader.style.display = 'none';
    document.querySelectorAll('.step').forEach(s => s.classList.add('active'));
    return;
  }


  /* ---------- scroll suave ---------- */
  {
    lenis = new Lenis({lerp: .085, smoothWheel: true});
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    tick(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }

  /* ---------- intro ---------- */
  const count = document.getElementById('count'), bar = document.getElementById('bar'), c = {v: 0};
  const tl = gsap.timeline();
  tl.from('.loader-word span', {yPercent: 110, duration: .9, ease: 'expo.out', stagger: .05}, 0)
    .to(c, {v: 100, duration: 1.7, ease: 'power2.inOut', onUpdate(){
      count.textContent = String(Math.round(c.v)).padStart(3, '0'); bar.style.transform = 'scaleX(' + c.v / 100 + ')';
    }}, 0)
    .to('.loader-word span', {yPercent: -110, duration: .6, ease: 'power3.in', stagger: .035}, '-=.15')
    .to(loader, {clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut'}, '-=.1')
    .add(() => { loader.style.display = 'none'; if (lenis) lenis.start(); })
    .from('.hero-title .line > span', {yPercent: 140, duration: 1.3, ease: 'expo.out', stagger: .12}, '-=.6')
    .from(['.hero-status', '.hero-label', '.hero-sub', '.hero-ctas', '.badge', '.hero-rule', '#nav'], {y: 24, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: .07}, '-=1')
    .from('#waves', {opacity: 0, duration: 2, ease: 'power2.out'}, '-=1.4')
    .fromTo(O, {reveal: 0}, {reveal: 1, duration: 2.2, ease: 'expo.out'}, '<')


  /* ---------- capítulos: animaciones ---------- */
  document.querySelectorAll('.chapter').forEach((ch, i) => {
    gsap.from(ch.querySelectorAll('.cl > span'), {yPercent: 135, duration: 1.4, ease: 'expo.out', stagger: .12,
      scrollTrigger: {trigger: ch, start: 'top 62%'}});
    const b = beams.find(x => ch.contains(x.cvs));
    if (b) {
      ScrollTrigger.create({trigger: ch, start: 'top bottom', end: 'bottom top', scrub: true, onUpdate: s => { b.p = s.progress; }});
      gsap.from(b.cvs, {opacity: 0, scale: .6, duration: 1.6, ease: 'expo.out', scrollTrigger: {trigger: ch, start: 'top 60%'}});
    }
  });
  document.querySelectorAll('.stat .num').forEach(n => {
    const to = +n.dataset.to; if (!to) return;
    const o = {v: 0}; n.textContent = '0';
    gsap.to(o, {v: to, duration: 1.8, ease: 'power2.out', onUpdate: () => { n.textContent = Math.round(o.v); },
      scrollTrigger: {trigger: n, start: 'top 88%'}});
  });

  /* ---------- arco que se dibuja (estilo Lusion) ---------- */
  const arcP = document.getElementById('arcPath');
  if (arcP) {
    const L = arcP.getTotalLength();
    arcP.style.strokeDasharray = L; arcP.style.strokeDashoffset = L;
    gsap.to(arcP, {strokeDashoffset: 0, ease: 'none',
      scrollTrigger: {trigger: '.manifest', start: 'top 85%', end: 'bottom 45%', scrub: 1}});
  }

  /* la aurora cambia de tono al scrollear: lo hace effects/aurora.ts */

  /* ---------- hero al scrollear ---------- */
  gsap.to('.hero-title', {yPercent: -18, opacity: .15, ease: 'none',
    scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
  if (O.ready) gsap.to('#orb', {yPercent: -18, opacity: .25, ease: 'none',
    scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
  gsap.to('#waves', {yPercent: 20, ease: 'none',
    scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});

  /* ---------- transición hero → capítulo ---------- */
  // el contenido del hero se disuelve en vez de cortarse contra el borde (.hero-content no lo toca la intro)
  gsap.fromTo('.hero-content', {opacity: 1}, {opacity: 0, ease: 'none', immediateRender: false,
    scrollTrigger: {trigger: '.hero', start: '30% top', end: '80% top', scrub: true}});
  gsap.fromTo('.hero-rule', {opacity: 1}, {opacity: 0, ease: 'none', immediateRender: false,
    scrollTrigger: {trigger: '.hero', start: 'bottom 95%', end: 'bottom 55%', scrub: true}});
  // línea que baja desde "Scrolleá para explorar" hasta "Diseño que brilla"
  gsap.fromTo('.chapter-bridge i', {scaleY: 0}, {scaleY: 1, ease: 'none',
    scrollTrigger: {trigger: '#estudio', start: 'top 92%', end: 'top 25%', scrub: true}});

  /* ---------- brillo que sigue al mouse ---------- */
  const glow = document.getElementById('glow');
  const gx = gsap.quickTo(glow, 'x', {duration: 1.2, ease: 'power3'}), gy = gsap.quickTo(glow, 'y', {duration: 1.2, ease: 'power3'});
  gsap.set(glow, {x: innerWidth * .6, y: innerHeight * .4});
  on(hero, 'pointermove', e => { const r = hero.getBoundingClientRect(); gx(e.clientX - r.left); gy(e.clientY - r.top); });

  /* ---------- revelados genéricos ---------- */
  gsap.utils.toArray('[data-reveal]').forEach(el => {
    gsap.from(el, {y: 40, opacity: 0, duration: 1.1, ease: 'power3.out',
      scrollTrigger: {trigger: el, start: 'top 88%'}});
  });

  /* ---------- manifiesto palabra por palabra ---------- */
  gsap.fromTo('#manifest .w', {opacity: .12}, {opacity: 1, stagger: .1, ease: 'none',
    scrollTrigger: {trigger: '#manifest', start: 'top 85%', end: 'bottom 55%', scrub: true}});

  /* ---------- servicios: scroll horizontal ---------- */
  const mm = gsap.matchMedia();
  signal.addEventListener('abort', () => mm.revert());
  mm.add('(min-width: 900px)', () => {
    const track = document.getElementById('track');
    const dist = () => track.scrollWidth - track.clientWidth;
    gsap.to(track, {x: () => -dist(), ease: 'none',
      scrollTrigger: {trigger: '.services', start: () => document.querySelector('.services-pin').offsetHeight > innerHeight ? 'bottom bottom' : 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, refreshPriority: 3}});
  });
  mm.add('(max-width: 899px)', () => {
    gsap.utils.toArray('.card').forEach(card => gsap.from(card, {y: 60, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: {trigger: card, start: 'top 90%'}}));
  });

  /* ---------- capítulo código: se escribe y se arma la web ---------- */
  const cc = document.querySelector('.chapter-code');
  if (cc) {
    gsap.from(cc.querySelectorAll('.cl > span'), {yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: .12, scrollTrigger: {trigger: cc, start: 'top 65%'}});
    gsap.from(cc.querySelectorAll('.code-copy p, .code-copy .chapter-link'), {y: 30, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: .1, scrollTrigger: {trigger: cc, start: 'top 60%'}});
    const T = cc.querySelectorAll('.ln .t'), q = x => cc.querySelectorAll(x), stat = document.getElementById('fstat');
    gsap.set(T, {clipPath: 'inset(0 100% 0 0)'});
    gsap.set(q('.pv-nav, .pv-h, .pv-btn, .pv-cards i, .pv-ok'), {opacity: 0, y: 16});
    const tl = gsap.timeline({paused: true, onUpdate(){ const ok = tl.progress() > .97; stat.classList.toggle('ok', ok); stat.textContent = ok ? stat.dataset.done : stat.dataset.writing; }});
    const type = i => { const n = T[i].textContent.length; tl.to(T[i], {clipPath: 'inset(0 0% 0 0)', duration: Math.max(.25, n * .028), ease: 'steps(' + n + ')'}); };
    const show = (sel, extra) => tl.to(q(sel), Object.assign({opacity: 1, y: 0, duration: .45, ease: 'power3.out'}, extra || {}));
    type(0); show('.pv-nav');
    type(1); show('.pv-h');
    type(2); show('.pv-btn');
    type(3); type(4); type(5); show('.pv-cards i', {stagger: .12}); type(6);
    type(7); tl.fromTo(q('.pv-h'), {y: 34}, {y: 0, duration: .7, ease: 'back.out(2.5)', immediateRender: false});
    type(8); show('.pv-ok');
    tl.to({}, {duration: .3});
    mm.add('(min-width: 900px)', () => {
      ScrollTrigger.create({trigger: cc, start: 'top top', end: '+=140%', pin: true, scrub: 1, animation: tl, refreshPriority: 1});
    });
    mm.add('(max-width: 899px)', () => {
      ScrollTrigger.create({trigger: cc.querySelector('.frame'), start: 'top 70%', onEnter: () => tl.play()});
    });
  }


  /* ---------- zoom: animación ---------- */
  if (zoom) {
    const {Z, drawZ, zSec, zScene, zHint} = zoom;
    // En celular, "TU MARCA" se queda quieta y completa un tramo antes de empezar el zoom:
    // con el scroll táctil el zoom arrancaba enseguida y la palabra se veía cortada.
    // Va dentro de matchMedia para que se rearme si cambia el ancho de la pantalla (girar el celular,
    // achicar la ventana): si no, quedaba armado para el ancho con el que cargó la página.
    const buildZoom = (hold: number) => {
      Z.p = 0; drawZ();
      const zTl = gsap.timeline({defaults: {ease: 'none'}});
      zTl.to(Z, {p: 1, duration: 1, onUpdate: drawZ}, hold)
         .to(zHint, {opacity: 0, y: 20, duration: .15}, hold)
         .to([zScene, zSec.querySelector('.zoom-svg')], {opacity: 0, duration: .18}, hold + .82);
      ScrollTrigger.create({trigger: zSec, start: 'top top', end: `+=${Math.round(170 * (1 + hold))}%`, pin: true, scrub: 1, animation: zTl, refreshPriority: 2});
      return () => { Z.p = 0; drawZ(); };
    };
    mm.add('(max-width: 899px)', () => buildZoom(.2));
    mm.add('(min-width: 900px)', () => buildZoom(0));
  }

  /* ---------- reglas de sección ---------- */
  gsap.utils.toArray('.sec-rule').forEach(r => {
    gsap.from(r.querySelectorAll('s'), {scaleX: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: {trigger: r, start: 'top 90%'}});
    gsap.from(r.querySelectorAll('i, span'), {opacity: 0, y: 10, duration: .8, stagger: .06, ease: 'power3.out', scrollTrigger: {trigger: r, start: 'top 90%'}});
  });

  /* ---------- por qué: íconos que se dibujan ---------- */
  gsap.utils.toArray('.why-ico').forEach(svg => {
    const parts = svg.querySelectorAll('path, circle');
    gsap.set(parts, {strokeDasharray: 1, strokeDashoffset: 1});
    gsap.to(parts, {strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: .15, scrollTrigger: {trigger: svg, start: 'top 85%'}});
  });

  document.querySelectorAll('.card').forEach(card => on(card, 'pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  /* ---------- proceso ---------- */
  gsap.fromTo('#stepsLine', {scaleY: 0}, {scaleY: 1, ease: 'none',
    scrollTrigger: {trigger: '#steps', start: 'top 65%', end: 'bottom 60%', scrub: true}});
  gsap.utils.toArray('.step').forEach(s => ScrollTrigger.create({trigger: s, start: 'top 68%',
    onEnter: () => s.classList.add('active'), onLeaveBack: () => s.classList.remove('active')}));

  /* ---------- conceptos ---------- */
  gsap.utils.toArray('.concept').forEach(c => {
    gsap.from(c.querySelector('.mock'), {y: 80, opacity: 0, scale: .96, duration: 1.3, ease: 'expo.out', scrollTrigger: {trigger: c, start: 'top 80%'}});
    gsap.from(c.querySelectorAll('.concept-info > *'), {y: 30, opacity: 0, duration: 1, ease: 'power3.out', stagger: .08, scrollTrigger: {trigger: c, start: 'top 75%'}});
    const page = c.querySelector('.ms-page'), scr = c.querySelector('.mock-screen');
    gsap.to(page, {y: () => -(page.offsetHeight - scr.offsetHeight), ease: 'none',
      scrollTrigger: {trigger: c.querySelector('.mock-wrap'), start: 'top 55%', end: 'bottom 12%', scrub: 1, invalidateOnRefresh: true}});
    const ph = c.querySelector('.phone');
    gsap.fromTo(ph, {y: 60}, {y: -40, ease: 'none', scrollTrigger: {trigger: c, start: 'top bottom', end: 'bottom top', scrub: true}});
    gsap.from(ph, {opacity: 0, x: c.classList.contains('rev') ? -40 : 40, duration: 1.2, ease: 'expo.out', scrollTrigger: {trigger: c, start: 'top 70%'}});
  });

  /* ---------- incluye, rubros y faq ---------- */
  gsap.from('.inc-grid li', {y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: .06, scrollTrigger: {trigger: '.inc-grid', start: 'top 85%'}});
  gsap.from('.qa', {y: 24, opacity: 0, duration: .9, ease: 'power3.out', stagger: .06, scrollTrigger: {trigger: '.faq-list', start: 'top 85%'}});

  /* ---------- CTA y footer ---------- */
  gsap.from('.cta-title .line > span', {yPercent: 140, duration: 1.3, ease: 'expo.out', stagger: .12,
    scrollTrigger: {trigger: '.cta-title', start: 'top 85%'}});
  gsap.from('.footer-word span', {yPercent: 100, duration: 1.4, ease: 'expo.out', stagger: .06,
    scrollTrigger: {trigger: '.footer-word', start: 'top 95%'}});

  /* ---------- botones magnéticos y cursor ---------- */
  if (fine) {
    document.querySelectorAll('.magnetic').forEach(el => {
      const s = el.matches('.badge, .big-btn') ? .35 : .22;
      const xT = gsap.quickTo(el, 'x', {duration: .6, ease: 'power3'}), yT = gsap.quickTo(el, 'y', {duration: .6, ease: 'power3'});
      on(el, 'pointermove', e => { const r = el.getBoundingClientRect();
        xT((e.clientX - r.left - r.width / 2) * s); yT((e.clientY - r.top - r.height / 2) * s); });
      on(el, 'pointerleave', () => { xT(0); yT(0); });
    });
    const cur = document.getElementById('cursor'), dot = cur.querySelector('.cursor-dot'), ring = cur.querySelector('.cursor-ring');
    // sin la flecha de Windows, el punto marca dónde está el mouse: casi sin retraso para que sea preciso
    const dx = gsap.quickTo(dot, 'x', {duration: .04}), dy = gsap.quickTo(dot, 'y', {duration: .04});
    const rx = gsap.quickTo(ring, 'x', {duration: .5, ease: 'power3'}), ry = gsap.quickTo(ring, 'y', {duration: .5, ease: 'power3'});
    gsap.set([dot, ring], {xPercent: -50, yPercent: -50});
    on(window, 'pointermove', e => { cur.style.opacity = 1; dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
    on(document, 'mouseleave', () => { cur.style.opacity = 0; }); // al salir de la ventana se esconde
    // oculta la flecha del sistema (ver .custom-cursor en globals.css); solo con mouse, y se restaura al desmontar
    document.documentElement.classList.add('custom-cursor');
    signal.addEventListener('abort', () => document.documentElement.classList.remove('custom-cursor'), {once: true});
    document.querySelectorAll('a, button, .card, .concept').forEach(el => {
      on(el, 'pointerenter', () => cur.classList.add('hover'));
      on(el, 'pointerleave', () => cur.classList.remove('hover'));
    });
  }

  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
}
