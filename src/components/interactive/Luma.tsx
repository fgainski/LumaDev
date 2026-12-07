"use client";

import { useEffect, useRef, useState } from "react";
import { WA_LINK } from "@/lib/config";
import { slug } from "@/lib/tryBrand";
import { TB_EVENT, zoomState, scrollToTarget, type TryBrandDetail } from "@/lib/bus";

/** Lo que dice Luma al llegar a cada sección (una sola vez por sección). */
const MSG: Record<string, string> = {
  hero: "¡Hola! Soy Luma. Te acompaño mientras recorrés la página.",
  estudio: "Webs con movimiento, pensadas para que tu marca se note.",
  servicios: "Marca, web, tienda, turnos y hasta un asistente con IA para tu WhatsApp. ¿Cuál te sirve?",
  conceptos: "Seguí bajando: cada web de ejemplo se recorre sola.",
  proba: "Escribí el nombre de tu negocio y mirá cómo quedaría.",
  proceso: "Dato: el diseño inicial de tu web es sin costo. Lo ves antes de decidir.",
  faq: "¿Te quedó alguna duda? Tocame y hablamos.",
  contacto: "¡Te esperamos! Escribinos cuando quieras.",
};
const SECTIONS: [string, string][] = [
  [".hero", "hero"], ["#estudio", "estudio"], ["#servicios", "servicios"], ["#conceptos", "conceptos"],
  ["#proba", "proba"], ["#proceso", "proceso"], ["#faq", "faq"], ["#contacto", "contacto"],
];
/** Reacciones en "Probá tu marca". */
const R = {
  rubro: { gastro: "Mmm… ya me dio hambre.", moda: "Con ese estilo, la colección se vende sola.", salud: "Turnos online: menos llamadas, más tiempo para vos.", prof: "Clara y confiable, como tiene que ser.", inmo: "Una buena foto vende la casa. Y una buena web, también.", comercio: "WhatsApp a un toque: así se vende hoy." } as Record<string, string>,
  color: { ambar: "Ámbar: cálido, como una buena birra.", coral: "Coral: fresco y con mucha energía.", bosque: "Verde bosque: natural y confiable.", oceano: "Océano, mi favorito. Es el color de LumaDev.", lavanda: "Lavanda: suave y distinto a todo.", grafito: "Grafito: minimal y elegante." } as Record<string, string>,
  estilo: { moderno: "Moderno: limpio y directo al grano.", elegante: "Elegante, con serif y todo. Qué fino.", audaz: "¡Audaz! Esto no pasa desapercibido." } as Record<string, string>,
};
const rnd = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const sm = (a: number, b: number, x: number) => {
  const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

/** Luma: el bot que acompaña al visitante mientras scrollea. */
export default function Luma() {
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const botRef = useRef<HTMLButtonElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    const L = rootRef.current!, bot = botRef.current!, bubble = bubbleRef.current!;
    const eyes = bot.querySelector<SVGGElement>(".lb-eyes")!;
    const eyeEls = bot.querySelectorAll<SVGRectElement>(".lb-eye");
    const flame = bot.querySelector<SVGPathElement>(".lb-flame")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ac = new AbortController();
    const { signal } = ac;
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id);
      return id;
    };
    const isOn = () => L.classList.contains("on");

    // ---- burbuja que se escribe letra por letra ----
    let typeT = 0, hideT = 0;
    const say = (txt: string, ms?: number) => {
      clearInterval(typeT); clearTimeout(hideT);
      if (openRef.current) return;
      bubble.textContent = "";
      bubble.classList.add("show");
      let i = 0;
      typeT = window.setInterval(() => {
        bubble.textContent = txt.slice(0, ++i);
        if (i >= txt.length) clearInterval(typeT);
      }, 22);
      hideT = window.setTimeout(() => bubble.classList.remove("show"), innerWidth < 761 ? 3800 : ms || 5200);
    };
    const hop = () => {
      bot.classList.remove("hop");
      void bot.offsetWidth;
      bot.classList.add("hop");
    };

    // ---- comentarios por sección ----
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting || !isOn()) return;
        const k = (e.target as HTMLElement).dataset.luma!;
        if (seen.has(k)) return;
        seen.add(k);
        say(MSG[k]);
      }),
      { rootMargin: "-40% 0px -40% 0px" },
    );
    SECTIONS.forEach(([sel, k]) => {
      const el = document.querySelector<HTMLElement>(sel);
      if (el) { el.dataset.luma = k; io.observe(el); }
    });

    // ---- reacciones a "Probá tu marca" ----
    let nameT = 0;
    document.addEventListener(TB_EVENT, (ev) => {
      if (!isOn()) return;
      const { cause, st } = (ev as CustomEvent<TryBrandDetail>).detail;
      if (cause === "name") {
        clearTimeout(nameT);
        nameT = window.setTimeout(() => {
          const n = st.name.trim();
          if (!n) return;
          say(rnd([`“${n}”… me gusta cómo suena.`, `Ya me imagino el cartel de ${n}.`, `${slug(n)}.com.ar… ¿ya lo registraste?`, `${n} tiene pinta de marca grande.`]), 4200);
          hop();
        }, 1100);
        return;
      }
      clearTimeout(nameT);
      let t: string | undefined;
      if (cause === "rubro") t = R.rubro[st.rubro];
      else if (cause === "color") t = R.color[st.color];
      else if (cause === "estilo") t = R.estilo[st.estilo];
      else if (cause === "shuffle") t = rnd(["¡Sorpresa! ¿Qué te parece esta?", "Tiré los dados. ¿Te sirve?", "Esta me gusta. ¿Otra?"]);
      else if (cause === "wa") t = "¡Genial! Te espero del otro lado.";
      if (t) { say(t, 4200); hop(); }
    }, { signal });

    // ---- si te quedás quieto un rato ----
    let idleT = 0, idleDone = false;
    const resetIdle = () => {
      clearTimeout(idleT);
      if (idleDone) return;
      idleT = window.setTimeout(() => {
        if (!isOn() || openRef.current) return resetIdle();
        idleDone = true;
        hop();
        say(scrollY < innerHeight ? "¿Seguís ahí? Bajá, que lo mejor está más abajo." : "¿Seguís ahí? Si querés, tocame y te llevo a donde quieras.", 5600);
      }, 15000);
    };
    (["scroll", "pointermove", "keydown", "touchstart"] as const).forEach((e) => addEventListener(e, resetIdle, { passive: true, signal }));
    resetIdle();

    // ---- aparece después del loader ----
    later(() => {
      L.classList.add("on");
      seen.add("hero");
      later(() => say(MSG.hero, 5600), 700);
    }, 3400);

    // ---- vuelo: se queda atrás al scrollear rápido y después te alcanza ----
    let zoomSaid = false;
    // en celular vive arriba a la derecha, debajo del menú; en computadora, a media altura
    const isMobile = () => innerWidth < 761;
    let navH = 88;
    let y = isMobile() ? -120 : innerHeight * 1.2, vel = 0, tilt = 0, last = scrollY, mx = innerWidth / 2, my = innerHeight / 2;
    const t0 = performance.now();
    const baseY = () => (isMobile() ? navH + 34 : innerHeight * 0.36);
    addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true, signal });
    // Medidas sin transformar, tomadas solo al redimensionar: leerlas en cada cuadro (justo después de
    // escribir el transform) obligaba al navegador a recalcular estilos y layout en cada cuadro.
    let lw = 0, lh = 0, eyeX0 = 0, eyeY0 = 0;
    const measure = () => {
      lw = L.offsetWidth; lh = L.offsetHeight;
      navH = (document.querySelector(".nav") as HTMLElement | null)?.offsetHeight || 88;
      eyeX0 = L.offsetLeft + bot.offsetLeft + bot.offsetWidth / 2;
      eyeY0 = L.offsetTop + bot.offsetTop + bot.offsetHeight * 0.45;
    };
    measure();
    addEventListener("resize", measure, { signal });
    later(measure, 3500); // ya visible y con las fuentes cargadas
    let ex = 0, ey = 0, eyesCss = "", flameCss = "";
    let raf = 0;
    const fly = (now: number) => {
      raf = requestAnimationFrame(fly);
      const t = (now - t0) / 1000, sy = scrollY, d = sy - last;
      last = sy;
      vel += (d - vel) * 0.18;
      if (reduce) { L.style.transform = `translate3d(0,${baseY()}px,0)`; return; }
      // en celular se mueve poco hacia arriba para no meterse debajo del menú
      const drift = isMobile() ? Math.max(-70, Math.min(18, vel * 3.2)) : Math.max(-160, Math.min(160, vel * 3.2));
      const target = baseY() - drift;
      y += (target - y) * 0.06;
      tilt += (Math.max(-22, Math.min(22, vel * 0.9)) - tilt) * 0.1;
      const bob = Math.sin(t * 2.1) * 7, sway = Math.sin(t * 0.9) * 6;
      // durante el zoom de "TU MARCA" entra en remolino a la letra
      const zp = zoomState.p;
      const k = zp < 0.75 ? sm(0.03, 0.66, zp) : 1 - sm(0.84, 0.99, zp);
      if (zp > 0.005 && zp < 0.5 && !zoomSaid) { zoomSaid = true; say("¡Agarrate, que entramos!", 2400); }
      if (zp < 0.01) zoomSaid = false;
      let dx = 0, dy = 0, spin = 0, sc = 1;
      if (k > 0) {
        const w = lw, h = lh;
        const hx = innerWidth - 30 - w / 2 + sway, hy = y + bob + h / 2;
        const cx = innerWidth / 2, cy = innerHeight / 2;
        const R0 = Math.hypot(hx - cx, hy - cy), a0 = Math.atan2(hy - cy, hx - cx);
        const ek = 1 - Math.pow(1 - k, 2.2);
        const rad = R0 * (1 - ek), ang = a0 + ek * Math.PI * 3;
        dx = cx + Math.cos(ang) * rad - hx;
        dy = cy + Math.sin(ang) * rad * 0.82 - hy;
        spin = ek * 480;
        sc = 1 - sm(0.45, 0.96, k) * 0.97;
      }
      const tx = sway + dx, ty = y + bob + dy;
      L.style.transform = `translate3d(${tx}px,${ty}px,0) rotate(${tilt + spin}deg) scale(${sc})`;
      if (k > 0.3) bubble.classList.remove("show");
      // solo se escribe si cambió: cada escritura obliga a recalcular estilos
      const fc = `scaleY(${(1 + Math.min(1.6, Math.abs(vel) / 14)).toFixed(3)})`;
      if (fc !== flameCss) flame.style.transform = flameCss = fc;
      // ojos que miran al cursor. El suavizado lo hace este loop: con una transición CSS,
      // cada cuadro cancelaba la anterior y creaba otra.
      const cx = eyeX0 + tx, cy = eyeY0 + ty;
      const a = Math.atan2(my - cy, mx - cx), dist = Math.min(1, Math.hypot(mx - cx, my - cy) / 300);
      ex += (Math.cos(a) * 3.2 * dist - ex) * 0.15;
      ey += (Math.sin(a) * 2.6 * dist - ey) * 0.15;
      const ec = `translate(${ex.toFixed(2)}px,${ey.toFixed(2)}px)`;
      if (ec !== eyesCss) eyes.style.transform = eyesCss = ec;
    };
    raf = requestAnimationFrame(fly);

    // ---- parpadeo ----
    const blink = () => {
      eyeEls.forEach((e) => { e.classList.remove("blink"); void e.getBBox(); e.classList.add("blink"); });
      later(blink, 2500 + Math.random() * 3500);
    };
    blink();

    // ---- cerrar el menú al tocar afuera o con Escape ----
    document.addEventListener("click", (e) => { if (!L.contains(e.target as Node)) setOpen(false); }, { signal });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); }, { signal });

    return () => {
      ac.abort();
      io.disconnect();
      cancelAnimationFrame(raf);
      [typeT, hideT, nameT, idleT].forEach((id) => { clearTimeout(id); clearInterval(id); });
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  const toggle = () => {
    bubbleRef.current?.classList.remove("show");
    setOpen((o) => !o);
  };
  const close = () => setOpen(false);

  return (
    <div className="luma" id="luma" ref={rootRef}>
      <div className="luma-bubble" ref={bubbleRef} role="status" aria-live="polite" />
      <div className="luma-menu" id="lumaMenu" hidden={!open}>
        <p>¿En qué te ayudo?</p>
        <a className="luma-wa-link" href={WA_LINK} target="_blank" rel="noopener" onClick={close}>
          Escribinos por WhatsApp <span>↗</span>
        </a>
        <a href="#proba" onClick={close}>Probá tu marca <span>→</span></a>
        <a href="#conceptos" onClick={close}>Ver webs de ejemplo <span>→</span></a>
        <button type="button" onClick={() => { close(); scrollToTarget(0); }}>
          Volver arriba <span>↑</span>
        </button>
      </div>
      <button
        type="button" className="luma-bot" ref={botRef} onClick={toggle}
        aria-label="Luma, el asistente de LumaDev. Abrir menú" aria-expanded={open} aria-controls="lumaMenu"
      >
        <svg viewBox="0 0 80 100" aria-hidden="true">
            <defs>
              <linearGradient id="lbBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4F5FF" /><stop offset="1" stopColor="#B9C2FF" /></linearGradient>
              <linearGradient id="lbFlame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7DD3FC" /><stop offset=".5" stopColor="#5EEAD4" stopOpacity=".8" /><stop offset="1" stopColor="#5EEAD4" stopOpacity="0" /></linearGradient>
              <radialGradient id="lbGlow"><stop offset="0" stopColor="#5EEAD4" stopOpacity=".55" /><stop offset="1" stopColor="#5EEAD4" stopOpacity="0" /></radialGradient>
            </defs>
            <ellipse className="lb-glow" cx="40" cy="50" rx="40" ry="40" fill="url(#lbGlow)" />
            <path className="lb-flame" d="M30 74 Q40 104 50 74 Z" fill="url(#lbFlame)" />
            <g className="lb-ant"><line x1="40" y1="21" x2="40" y2="10" stroke="#B9C2FF" strokeWidth="2.4" strokeLinecap="round" /><circle className="lb-tip" cx="40" cy="8" r="4.2" fill="#5EEAD4" /></g>
            <rect className="lb-ear" x="8" y="40" width="7" height="16" rx="3.5" fill="#818CF8" />
            <rect className="lb-ear lb-ear-r" x="65" y="40" width="7" height="16" rx="3.5" fill="#818CF8" />
            <rect x="13" y="20" width="54" height="56" rx="25" fill="url(#lbBody)" />
            <rect x="19" y="31" width="42" height="27" rx="13.5" fill="#0E1020" />
            <g className="lb-eyes"><rect className="lb-eye" x="28" y="38" width="7.5" height="12" rx="3.75" fill="#5EEAD4" /><rect className="lb-eye" x="44.5" y="38" width="7.5" height="12" rx="3.75" fill="#5EEAD4" /></g>
            <path className="lb-mouth" d="M35 66 Q40 70 45 66" fill="none" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" />
          </svg>
      </button>
    </div>
  );
}
