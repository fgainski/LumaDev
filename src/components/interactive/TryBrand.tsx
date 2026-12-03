"use client";

import { useEffect, useRef, useState } from "react";
import type React from "react";
import gsap from "gsap";
import { RUBROS, COLORES, ESTILOS, NOMBRES_EJEMPLO, slug } from "@/lib/tryBrand";
import { waLink } from "@/lib/config";
import { emitTryBrand, type TryBrandCause } from "@/lib/bus";

type State = { name: string; rubro: string; color: string; estilo: string };
const pick = (o: object) => {
  const k = Object.keys(o);
  return k[Math.floor(Math.random() * k.length)];
};

export default function TryBrand() {
  const [st, setSt] = useState<State>({ name: "Café Aurora", rubro: "gastro", color: "ambar", estilo: "moderno" });
  // cada vez que cambia rubro/color/estilo (no el nombre) se anima la vista previa
  const [animKey, setAnimKey] = useState(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const lastCause = useRef<TryBrandCause | null>(null);

  const update = (patch: Partial<State>, cause: TryBrandCause) => {
    setSt((s) => ({ ...s, ...patch }));
    lastCause.current = cause;
    if (cause !== "name") setAnimKey((k) => k + 1);
  };

  // avisar a Luma después de cada cambio
  useEffect(() => {
    if (lastCause.current) emitTryBrand({ cause: lastCause.current, st });
  }, [st]);

  useEffect(() => {
    if (!animKey || !screenRef.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scr = screenRef.current;
    gsap.fromTo(
      scr.querySelectorAll(".tb-nav, .tb-kicker, .tb-title, .tb-sub, .tb-cta, .tb-card, .tb-band"),
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.05, overwrite: true },
    );
    gsap.fromTo(scr.querySelector(".tb-deco"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: "expo.out", overwrite: true });
  }, [animKey]);

  const r = RUBROS[st.rubro], c = COLORES[st.color], e = ESTILOS[st.estilo];
  const name = st.name || "Tu marca";

  // tamaño del título según el largo del nombre
  const longest = Math.max(...name.split(/\s+/).map((w) => w.length), 4);
  const len = Math.max(name.length * 0.62, longest);
  const tfs = Math.min(e.max, 44 / (len * e.w)).toFixed(2) + "cqw";

  const msg = `¡Hola LumaDev! Probé la vista previa para "${st.name || "mi negocio"}" (rubro: ${r.n}, color: ${c.n}, estilo: ${e.n}) y quiero una web así.`;
  const band = (name + "  ✦  ").repeat(6);

  const shuffle = () => {
    let n: string;
    do n = NOMBRES_EJEMPLO[Math.floor(Math.random() * NOMBRES_EJEMPLO.length)];
    while (n === st.name);
    update({ name: n, rubro: pick(RUBROS), color: pick(COLORES), estilo: pick(ESTILOS) }, "shuffle");
  };

  const screenStyle = { "--bg-p": c.bg, "--ink-p": c.ink, "--ac": c.ac, "--ac2": c.ac2 } as React.CSSProperties;

  return (
    <section className="tryit wrap" id="proba">
      <div className="sec-head">
        <h2 className="h2" data-reveal="">
          Probá <em>tu marca.</em>
        </h2>
        <p className="note" data-reveal="">
          Escribí el nombre de tu negocio, elegí rubro, color y estilo, y mirá cómo podría verse tu web. Si te gusta, nos la mandás por WhatsApp.
        </p>
      </div>
      <div className="tb">
        <div className="tb-controls" data-reveal="">
          <label className="tb-field">
            <span className="tb-lab">Nombre de tu negocio</span>
            <input
              type="text" maxLength={24} value={st.name} autoComplete="off" spellCheck={false} aria-label="Nombre de tu negocio"
              onChange={(ev) => update({ name: ev.target.value.trimStart() }, "name")}
              onFocus={(ev) => ev.target.select()}
            />
          </label>
          <div className="tb-group">
            <span className="tb-lab" id="tbRubroL">Rubro</span>
            <div className="tb-chips" role="group" aria-labelledby="tbRubroL">
              {Object.entries(RUBROS).map(([id, d]) => (
                <button key={id} type="button" aria-pressed={st.rubro === id} onClick={() => update({ rubro: id }, "rubro")}>{d.n}</button>
              ))}
            </div>
          </div>
          <div className="tb-group">
            <span className="tb-lab" id="tbColorL">Color</span>
            <div className="tb-swatches" role="group" aria-labelledby="tbColorL">
              {Object.entries(COLORES).map(([id, d]) => (
                <button
                  key={id} type="button" aria-label={d.n} title={d.n} aria-pressed={st.color === id}
                  style={{ background: `linear-gradient(135deg, ${d.bg} 0 48%, ${d.ac} 52% 100%)` }}
                  onClick={() => update({ color: id }, "color")}
                />
              ))}
            </div>
          </div>
          <div className="tb-group">
            <span className="tb-lab" id="tbStyleL">Estilo</span>
            <div className="tb-chips" role="group" aria-labelledby="tbStyleL">
              {Object.entries(ESTILOS).map(([id, d]) => (
                <button key={id} type="button" aria-pressed={st.estilo === id} onClick={() => update({ estilo: id }, "estilo")}>{d.n}</button>
              ))}
            </div>
          </div>
          <div className="tb-actions">
            <a href={waLink(msg)} className="btn btn-solid" target="_blank" rel="noopener" onClick={() => emitTryBrand({ cause: "wa", st })}>
              Quiero una web así <span className="arr">↗</span>
            </a>
            <button type="button" className="btn btn-ghost" onClick={shuffle}>
              Sorprendeme <span className="arr">↻</span>
            </button>
          </div>
          <p className="tb-note">Es una vista previa automática para que te imagines la idea. Tu web real se diseña a medida, desde cero.</p>
        </div>

        <div className="tb-preview" data-reveal="">
          <span className="fc tl">+</span><span className="fc tr">+</span><span className="fc bl">+</span><span className="fc br">+</span>
          <div className="tb-frame">
            <div className="tb-bar">
              <span className="fdots"><i /><i /><i /></span>
              <span className="tb-url">
                <svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="5.5" width="8" height="5.5" rx="1.2" /><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" /></svg>
                <b>{slug(st.name)}</b>.com.ar
              </span>
            </div>
            <div className="tb-screen" ref={screenRef} data-style={st.estilo} style={screenStyle} role="img" aria-label={`Vista previa de la web de ${name}`}>
              <div className="tb-site">
                <div className="tb-nav">
                  <b className="tb-logo">{name}</b>
                  <span className="tb-links">{r.nav.map((n) => <span key={n}>{n}</span>)}</span>
                  <span className="tb-navbtn">{r.cta}</span>
                </div>
                <div className="tb-hero">
                  <div className="tb-copy">
                    <p className="tb-kicker">{r.k}</p>
                    <h3 className="tb-title" style={{ "--tfs": tfs } as React.CSSProperties}>{name}</h3>
                    <p className="tb-sub">{r.sub}</p>
                    <span className="tb-cta">{r.cta}</span>
                  </div>
                  <div className="tb-deco" aria-hidden="true">
                    <i className="d-orb" /><i className="d-arch" /><i className="d-ring r1" /><i className="d-ring r2" />
                  </div>
                </div>
                <div className="tb-band" aria-hidden="true">
                  <div className="tb-band-in"><span>{band}</span><span>{band}</span></div>
                </div>
                <div className="tb-cards">
                  {r.cards.map((n, i) => (
                    <div className="tb-card" key={n}>
                      <i style={{ "--ang": `${[135, 200, 60][i]}deg` } as React.CSSProperties} />
                      <span>{n}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
