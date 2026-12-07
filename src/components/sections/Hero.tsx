export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="floor" data-fade-bottom="" aria-hidden="true"><i /></div>
      <canvas id="waves" aria-hidden="true" />
      <div className="glow" id="glow" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <canvas className="orb" id="orb" aria-hidden="true" />
      <div className="wrap hero-content">
        <div className="hero-status">
          <span className="status-av"><span className="dot" aria-hidden="true" />Disponibles para nuevos proyectos</span>
          <span className="status-loc">Buenos Aires{" "}<i aria-hidden="true" />{" "}<span className="time" id="baTime">--:--</span></span>
        </div>
        <p className="label hero-label">Marca · Web · IA</p>
        <h1 className="hero-title">
          <span className="line">
            <span>Hacé{" "}<em>realidad</em></span>
          </span>
          <span className="line"><span>tu marca.</span></span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-sub">Marca, webs con{" "}<strong>movimiento</strong>{" "}y herramientas que trabajan por vos, para emprendimientos y pymes que no quieren verse como todas.</p>
          <div className="hero-ctas">
            <a href="#contacto" className="btn btn-solid magnetic">Empezá tu proyecto{" "}<span className="arr">→</span></a>
            <a href="#servicios" className="btn btn-ghost magnetic">Ver servicios</a>
          </div>
        </div>
      </div>
      <a href="#contacto" className="badge magnetic" aria-label="Hablemos">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <defs><path id="circ" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs>
          <text><textPath href="#circ" textLength="290" lengthAdjust="spacing">HABLEMOS · HABLEMOS · HABLEMOS ·{" "}</textPath></text>
        </svg>
        <span className="badge-arrow">↗</span>
      </a>
      <div className="hero-rule" aria-hidden="true">
        <i>+</i>
        <s />
        <i>+</i>
        <s />
        <span><b />Scrolleá para explorar</span>
        <s />
        <i>+</i>
        <s />
        <i>+</i>
      </div>
    </section>
  );
}
