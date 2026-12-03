// @ts-nocheck
// Portado del boceto HTML original. Pendiente: tipar de a poco (por eso el @ts-nocheck).
import { getLenis } from "@/lib/bus";
import type { Scope } from "./scope";

/** Detalles de interfaz: cruces de las tarjetas, luz en "Incluido", hora de Buenos Aires, links internos y nav. */
export function initUI({ on, every, reduce }: Scope) {
  /* ---------- cruces en las tarjetas y luz en "incluido" ---------- */
  document.querySelectorAll('.card').forEach(c => ['a1','a2','a3','a4'].forEach(k => { const b = document.createElement('b'); b.className = 'crn ' + k; b.textContent = '+'; b.setAttribute('aria-hidden', 'true'); c.appendChild(b); }));
  document.querySelectorAll('.inc-grid li').forEach(li => on(li, 'pointermove', e => {
    const r = li.getBoundingClientRect(); li.style.setProperty('--mx', (e.clientX - r.left) + 'px'); li.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  /* ---------- hora de Buenos Aires ---------- */
  const baTime = document.getElementById('baTime');
  const fmt = new Intl.DateTimeFormat('es-AR', {timeZone: 'America/Argentina/Buenos_Aires', hour: '2-digit', minute: '2-digit', hour12: false});
  const tick = () => { const [h, m] = fmt.format(new Date()).split(':'); baTime.innerHTML = h + '<span class="blink">:</span>' + m; };
  tick(); every(tick, 10000);

  /* ---------- links internos ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => on(a, 'click', e => {
    const id = a.getAttribute('href');
    e.preventDefault();
    if (id.length < 2) return;
    const el = document.querySelector(id);
    if (!el) return;
    const lenis = getLenis(); if (lenis) lenis.scrollTo(el, {duration: 1.6}); else el.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'});
  }));

  /* ---------- nav ---------- */
  const nav = document.getElementById('nav');
  let lastY = 0;
  on(window, 'scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 60);
    nav.classList.toggle('hidden', y > 400 && y > lastY);
    lastY = y;
  }, {passive: true});
}
