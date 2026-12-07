import { rich } from "@/i18n/rich";
import type { Dict } from "@/i18n";

export default function Hero({ t }: { t: Dict }) {
  const h = t.hero;
  return (
    <section className="hero" id="top">
      <div className="floor" data-fade-bottom="" aria-hidden="true"><i /></div>
      <canvas id="waves" aria-hidden="true" />
      <div className="glow" id="glow" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <canvas className="orb" id="orb" aria-hidden="true" />
      <div className="wrap hero-content">
        <div className="hero-status">
          <span className="status-av"><span className="dot" aria-hidden="true" />{h.status}</span>
          <span className="status-loc">{h.city}{" "}<i aria-hidden="true" />{" "}<span className="time" id="baTime">--:--</span></span>
        </div>
        <p className="label hero-label">{h.label}</p>
        <h1 className="hero-title">
          {h.title.map((line, i) => (
            <span className="line" key={i}><span>{rich(line)}</span></span>
          ))}
        </h1>
        <div className="hero-bottom">
          <p className="hero-sub">{rich(h.sub)}</p>
          <div className="hero-ctas">
            <a href="#contacto" className="btn btn-solid magnetic">{h.ctaMain}{" "}<span className="arr">→</span></a>
            <a href="#servicios" className="btn btn-ghost magnetic">{h.ctaSecondary}</a>
          </div>
        </div>
      </div>
      <a href="#contacto" className="badge magnetic" aria-label={h.badgeLabel}>
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <defs><path id="circ" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs>
          <text><textPath href="#circ" textLength="290" lengthAdjust="spacing">{h.badgeText}</textPath></text>
        </svg>
        <span className="badge-arrow">↗</span>
      </a>
      <div className="hero-rule" aria-hidden="true">
        <i>+</i>
        <s />
        <i>+</i>
        <s />
        <span><b />{h.scroll}</span>
        <s />
        <i>+</i>
        <s />
        <i>+</i>
      </div>
    </section>
  );
}
