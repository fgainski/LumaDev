import type React from "react";
export default function Services() {
  return (
    <section className="services" id="servicios">
      <div className="services-pin">
        <div className="wrap services-head">
          <div>
            <h2 className="h2" data-reveal="">Lo que{" "}<em>hacemos</em></h2>
          </div>
          <p className="services-note" data-reveal="">Seguí scrolleando →</p>
        </div>
        <div className="h-track" id="track">
          <article className="card">
            <div className="card-top"><span className="card-num">01</span><span className="card-arrow" aria-hidden="true">↗</span></div>
            <div className="card-visual">
              <svg viewBox="0 0 360 120" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><rect x="1" y="1" width="358" height="118" rx="10" opacity=".35" /><line x1="1" y1="22" x2="359" y2="22" opacity=".25" /><circle cx="14" cy="11.5" r="3" opacity=".5" /><circle cx="26" cy="11.5" r="3" opacity=".5" /><circle cx="38" cy="11.5" r="3" opacity=".5" /><rect className="sv-grow" x="22" y="40" width="170" height="12" rx="2" fill="currentColor" stroke="none" opacity=".9" /><rect className="sv-grow d1" x="22" y="60" width="120" height="8" rx="2" fill="currentColor" stroke="none" opacity=".45" /><rect className="sv-grow d2" x="22" y="84" width="64" height="18" rx="9" opacity=".8" /><circle className="sv-pulse" cx="282" cy="70" r="30" opacity=".55" /><circle cx="282" cy="70" r="15" fill="currentColor" stroke="none" opacity=".22" /></svg>
            </div>
            <h3>Landing animada</h3>
            <p>Una página de impacto para lanzar o presentar tu negocio, con todo lo importante en un solo lugar.</p>
            <ul className="bullets"><li>Secciones clave en una sola página</li><li>Animaciones de entrada y al scrollear</li><li>Botón de WhatsApp y formulario</li></ul>
            <p className="ideal"><span>Ideal para</span>Lanzamientos, campañas y emprendimientos nuevos</p>
          </article>
          <article className="card">
            <div className="card-top"><span className="card-num">02</span><span className="card-arrow" aria-hidden="true">↗</span></div>
            <div className="card-visual">
              <svg viewBox="0 0 360 120" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                <g className="sv-float f3" opacity=".25"><rect x="170" y="4" width="150" height="96" rx="8" /></g>
                <g className="sv-float f2" opacity=".5"><rect x="125" y="12" width="150" height="96" rx="8" style={{fill: "var(--bg2)"} as React.CSSProperties} /></g>
                <g className="sv-float f1"><rect x="80" y="20" width="150" height="96" rx="8" style={{fill: "var(--bg2)"} as React.CSSProperties} /><line x1="80" y1="36" x2="230" y2="36" opacity=".4" /><rect x="94" y="48" width="80" height="8" rx="2" fill="currentColor" stroke="none" /><rect x="94" y="63" width="110" height="5" rx="2" fill="currentColor" stroke="none" opacity=".4" /><rect x="94" y="73" width="92" height="5" rx="2" fill="currentColor" stroke="none" opacity=".4" /><rect x="94" y="90" width="44" height="13" rx="6.5" /></g>
              </svg>
            </div>
            <h3>Web completa</h3>
            <p>Varias secciones para mostrar todo lo que hacés, con lugar para crecer.</p>
            <ul className="bullets"><li>Inicio, servicios, nosotros y contacto</li><li>Galería de fotos o productos</li><li>SEO para aparecer en Google</li></ul>
            <p className="ideal"><span>Ideal para</span>Pymes que necesitan mostrar todo lo que hacen</p>
          </article>
          <article className="card">
            <div className="card-top"><span className="card-num">03</span><span className="card-arrow" aria-hidden="true">↗</span></div>
            <div className="card-visual">
              <svg viewBox="0 0 360 120" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                <rect x="8" y="14" width="136" height="92" rx="4" strokeDasharray="4 4" opacity=".35" />
                <rect x="20" y="26" width="112" height="14" fill="currentColor" stroke="none" opacity=".15" />
                <rect x="20" y="48" width="50" height="46" fill="currentColor" stroke="none" opacity=".15" />
                <rect x="78" y="48" width="54" height="8" fill="currentColor" stroke="none" opacity=".15" />
                <rect x="78" y="62" width="40" height="8" fill="currentColor" stroke="none" opacity=".15" />
                <g className="sv-arrow"><line x1="160" y1="60" x2="198" y2="60" /><polyline points="191,53 198,60 191,67" /></g>
                <g className="sv-glow"><rect x="214" y="10" width="138" height="100" rx="12" /><circle cx="318" cy="46" r="20" fill="currentColor" stroke="none" opacity=".25" /><circle cx="318" cy="46" r="26" opacity=".5" /><rect x="228" y="36" width="60" height="9" rx="2" fill="currentColor" stroke="none" /><rect x="228" y="51" width="44" height="5" rx="2" fill="currentColor" stroke="none" opacity=".45" /><rect x="228" y="82" width="40" height="14" rx="7" /></g>
              </svg>
            </div>
            <h3>Rediseño</h3>
            <p>Le damos nueva vida a tu web actual: más moderna, más rápida y con identidad propia.</p>
            <ul className="bullets"><li>Análisis de tu web actual</li><li>Nuevo diseño con identidad propia</li><li>Mejor velocidad y versión mobile</li></ul>
            <p className="ideal"><span>Ideal para</span>Negocios con una web vieja o que no genera consultas</p>
          </article>
          <article className="card">
            <div className="card-top"><span className="card-num">04</span><span className="card-arrow" aria-hidden="true">↗</span></div>
            <div className="card-visual">
              <svg viewBox="0 0 360 120" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                <path d="M180,60 L58,28" opacity=".3" />
                <path d="M180,60 L58,94" opacity=".3" />
                <path d="M180,60 L302,28" opacity=".3" />
                <path d="M180,60 L302,94" opacity=".3" />
                <circle r="2.6" fill="currentColor" stroke="none"><animateMotion dur="2.20s" repeatCount="indefinite" path="M180,60 L58,28" begin="0.0s" /></circle>
                <circle r="2.6" fill="currentColor" stroke="none"><animateMotion dur="2.55s" repeatCount="indefinite" path="M180,60 L58,94" begin="-0.6s" /></circle>
                <circle r="2.6" fill="currentColor" stroke="none"><animateMotion dur="2.90s" repeatCount="indefinite" path="M180,60 L302,28" begin="-1.2s" /></circle>
                <circle r="2.6" fill="currentColor" stroke="none"><animateMotion dur="3.25s" repeatCount="indefinite" path="M180,60 L302,94" begin="-1.8s" /></circle>
                <circle cx="180" cy="60" r="26" style={{fill: "var(--bg2)"} as React.CSSProperties} />
                <circle className="sv-pulse" cx="180" cy="60" r="34" opacity=".35" />
                <rect x="170" y="52" width="20" height="16" rx="2" />
                <line x1="170" y1="57" x2="190" y2="57" opacity=".6" />
                <g transform="translate(58 28)"><circle r="17" style={{fill: "var(--bg2)"} as React.CSSProperties} /><path d="M-7,-5 h14 v9 h-8 l-4,3 v-3 h-2 z" /></g>
                <g transform="translate(58 94)"><circle r="17" style={{fill: "var(--bg2)"} as React.CSSProperties} /><rect x="-7" y="-6" width="14" height="13" rx="1.5" /><line x1="-7" y1="-2" x2="7" y2="-2" /></g>
                <g transform="translate(302 28)"><circle r="17" style={{fill: "var(--bg2)"} as React.CSSProperties} /><rect x="-8" y="-5" width="16" height="11" rx="1.5" /><polyline points="-8,-5 0,1 8,-5" /></g>
                <g transform="translate(302 94)"><circle r="17" style={{fill: "var(--bg2)"} as React.CSSProperties} /><circle className="sv-spin" r="6" strokeDasharray="3 2.3" /><circle r="1.8" fill="currentColor" stroke="none" /></g>
              </svg>
            </div>
            <h3>Integraciones</h3>
            <p>Herramientas para que tu web no solo se vea bien: también trabaje por vos.</p>
            <ul className="bullets"><li>Chat y botón de WhatsApp</li><li>Turnos y reservas online</li><li>Formularios y automatizaciones</li></ul>
            <p className="ideal"><span>Ideal para</span>Negocios que quieren ahorrar tiempo</p>
          </article>
          <article className="card">
            <div className="card-top"><span className="card-num">05</span><span className="card-arrow" aria-hidden="true">↗</span></div>
            <div className="card-visual">
              <svg viewBox="0 0 360 120" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><circle cx="62" cy="60" r="40" opacity=".2" /><circle className="sv-spin slow" cx="62" cy="60" r="40" strokeWidth="1.5" strokeDasharray="70 182" /><polyline points="48,61 58,71 77,50" strokeWidth="1.5" /><rect className="sv-m" style={{animationDelay: "0.00s"}} x="140" y="24" width="28" height="28" rx="4" /><rect className="sv-m" style={{animationDelay: "0.22s"}} x="176" y="24" width="28" height="28" rx="4" /><rect className="sv-m" style={{animationDelay: "0.44s"}} x="212" y="24" width="28" height="28" rx="4" /><rect className="sv-m" style={{animationDelay: "0.66s"}} x="248" y="24" width="28" height="28" rx="4" /><rect className="sv-m" style={{animationDelay: "0.88s"}} x="284" y="24" width="28" height="28" rx="4" /><rect className="sv-m" style={{animationDelay: "1.10s"}} x="320" y="24" width="28" height="28" rx="4" /><rect className="sv-m" style={{animationDelay: "1.32s"}} x="140" y="64" width="28" height="28" rx="4" /><rect className="sv-m" style={{animationDelay: "1.54s"}} x="176" y="64" width="28" height="28" rx="4" /><rect className="sv-m" style={{animationDelay: "1.76s"}} x="212" y="64" width="28" height="28" rx="4" /><rect className="sv-m" style={{animationDelay: "1.98s"}} x="248" y="64" width="28" height="28" rx="4" /><rect className="sv-m" style={{animationDelay: "2.20s"}} x="284" y="64" width="28" height="28" rx="4" /><rect className="sv-m" style={{animationDelay: "2.42s"}} x="320" y="64" width="28" height="28" rx="4" /></svg>
            </div>
            <h3>Mantenimiento mensual</h3>
            <p>Vos te ocupás de tu negocio; de la web nos ocupamos nosotros, mes a mes.</p>
            <ul className="bullets"><li>Cambios de contenido cuando los necesites</li><li>Actualizaciones y copias de seguridad</li><li>Soporte directo por WhatsApp</li></ul>
            <p className="ideal"><span>Ideal para</span>Quienes no quieren preocuparse por la web</p>
          </article>
        </div>
      </div>
    </section>
  );
}
