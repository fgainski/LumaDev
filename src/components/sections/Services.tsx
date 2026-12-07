import type React from "react";

const BG2 = { fill: "var(--bg2)" } as React.CSSProperties;

function CardTop({ n, tag }: { n: string; tag: string }) {
  return (
    <div className="card-top">
      <span className="card-id"><span className="card-num">{n}</span><span className="card-tag">{tag}</span></span>
      <span className="card-arrow" aria-hidden="true">↗</span>
    </div>
  );
}

export default function Services() {
  return (
    <section className="services" id="servicios">
      <div className="services-pin">
        <div className="wrap services-head">
          <div>
            <h2 className="h2" data-reveal="">Lo que{" "}<em>hacemos</em></h2>
            <p className="services-sub" data-reveal="">Marca, web y herramientas que trabajan por vos.</p>
          </div>
          <p className="services-note" data-reveal="">Seguí scrolleando →</p>
        </div>
        <div className="h-track" id="track">
          <article className="card">
            <CardTop n="01" tag="Marca" />
            <div className="card-visual">
              <svg viewBox="0 0 360 120" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                <circle className="sv-spin slow" cx="60" cy="60" r="44" strokeDasharray="3 7" opacity=".45" />
                <circle cx="60" cy="60" r="30" fill="currentColor" stroke="none" opacity=".16" />
                <path d="M50,42 V78 H72" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="74" cy="44" r="3.5" fill="currentColor" stroke="none" />
                <circle className="sv-m" style={{ animationDelay: "0s" }} cx="150" cy="36" r="14" />
                <circle className="sv-m" style={{ animationDelay: ".25s" }} cx="186" cy="36" r="14" />
                <circle className="sv-m" style={{ animationDelay: ".5s" }} cx="222" cy="36" r="14" />
                <circle className="sv-m" style={{ animationDelay: ".75s" }} cx="258" cy="36" r="14" />
                <text x="136" y="104" fill="currentColor" stroke="none" fontSize="30" style={{ fontFamily: "var(--serif)", fontStyle: "italic" }}>Aa</text>
                <rect className="sv-grow" x="190" y="84" width="150" height="7" rx="2" fill="currentColor" stroke="none" opacity=".6" />
                <rect className="sv-grow d1" x="190" y="98" width="104" height="5" rx="2" fill="currentColor" stroke="none" opacity=".35" />
              </svg>
            </div>
            <h3>Identidad de marca</h3>
            <p>Logo, colores y tipografías para que tu negocio se reconozca en todos lados: la web, las redes y el local.</p>
            <ul className="bullets"><li>Logo y sus variantes</li><li>Paleta de colores y tipografías</li><li>Mini manual para usar tu marca bien</li></ul>
            <p className="ideal"><span>Ideal para</span>Emprendimientos que arrancan o marcas que necesitan un cambio</p>
          </article>
          <article className="card">
            <CardTop n="02" tag="Web" />
            <div className="card-visual">
              <svg viewBox="0 0 360 120" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                <g className="sv-float f3" opacity=".25"><rect x="170" y="4" width="150" height="96" rx="8" /></g>
                <g className="sv-float f2" opacity=".5"><rect x="125" y="12" width="150" height="96" rx="8" style={BG2} /></g>
                <g className="sv-float f1"><rect x="80" y="20" width="150" height="96" rx="8" style={BG2} /><line x1="80" y1="36" x2="230" y2="36" opacity=".4" /><rect x="94" y="48" width="80" height="8" rx="2" fill="currentColor" stroke="none" /><rect x="94" y="63" width="110" height="5" rx="2" fill="currentColor" stroke="none" opacity=".4" /><rect x="94" y="73" width="92" height="5" rx="2" fill="currentColor" stroke="none" opacity=".4" /><rect x="94" y="90" width="44" height="13" rx="6.5" /></g>
              </svg>
            </div>
            <h3>Web a medida</h3>
            <p>Desde una landing de impacto hasta una web completa, o el rediseño de la que ya tenés. Siempre con movimiento.</p>
            <ul className="bullets"><li>Landing para lanzar o presentar tu negocio</li><li>Web completa con todas tus secciones</li><li>Rediseño de tu web actual</li></ul>
            <p className="ideal"><span>Ideal para</span>Negocios que quieren una web que no se vea como todas</p>
          </article>
          <article className="card">
            <CardTop n="03" tag="Vender" />
            <div className="card-visual">
              <svg viewBox="0 0 360 120" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                {[14, 86, 158].map((x, i) => (
                  <g key={x} className={`sv-float f${i + 1}`}>
                    <rect x={x} y="14" width="62" height="92" rx="8" style={BG2} />
                    <rect x={x + 8} y="22" width="46" height="44" rx="4" fill="currentColor" stroke="none" opacity=".18" />
                    <rect x={x + 8} y="74" width="34" height="5" rx="2" fill="currentColor" stroke="none" opacity=".5" />
                    <rect x={x + 8} y="86" width="22" height="8" rx="2" fill="currentColor" stroke="none" />
                  </g>
                ))}
                <g className="sv-arrow"><line x1="230" y1="60" x2="256" y2="60" /><polyline points="249,53 256,60 249,67" /></g>
                <g className="sv-glow">
                  <rect x="270" y="26" width="78" height="66" rx="10" />
                  <line x1="270" y1="40" x2="348" y2="40" opacity=".5" />
                  <circle cx="309" cy="67" r="13" />
                  <polyline points="303,67 307.5,71.5 316,62" strokeWidth="1.5" />
                </g>
              </svg>
            </div>
            <h3>Tienda online</h3>
            <p>Vendé las 24 horas: tus productos con fotos, precios y carrito, y el cobro directo con Mercado Pago.</p>
            <ul className="bullets"><li>Catálogo con categorías y stock</li><li>Carrito y pago con Mercado Pago</li><li>Aviso de cada venta por WhatsApp o mail</li></ul>
            <p className="ideal"><span>Ideal para</span>Moda, comercios y marcas que venden productos</p>
          </article>
          <article className="card">
            <CardTop n="04" tag="Agendar" />
            <div className="card-visual">
              <svg viewBox="0 0 360 120" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                <rect x="14" y="8" width="190" height="104" rx="10" opacity=".4" />
                <line x1="14" y1="30" x2="204" y2="30" opacity=".3" />
                <rect x="26" y="15" width="56" height="8" rx="2" fill="currentColor" stroke="none" opacity=".5" />
                {[0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4, 5].map((c) => (
                  <rect key={`${r}-${c}`} className="sv-m" style={{ animationDelay: `${((r * 6 + c) * 0.18).toFixed(2)}s` }}
                    x={26 + c * 29} y={40 + r * 23} width="22" height="18" rx="3" opacity=".7" />
                )))}
                <circle className="sv-pulse" cx="282" cy="60" r="40" opacity=".3" />
                <circle cx="282" cy="60" r="28" style={BG2} />
                <line x1="282" y1="60" x2="282" y2="43" strokeWidth="1.5" strokeLinecap="round" />
                <g className="sv-spin slow"><circle cx="282" cy="60" r="28" stroke="none" /><line x1="282" y1="60" x2="300" y2="60" strokeLinecap="round" /></g>
                <circle cx="282" cy="60" r="2.5" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <h3>Turnos y reservas</h3>
            <p>Tus clientes reservan solos, a cualquier hora, y vos dejás de coordinar por teléfono.</p>
            <ul className="bullets"><li>Agenda online con tus horarios</li><li>Recordatorios automáticos</li><li>Menú digital y reservas para gastronomía</li></ul>
            <p className="ideal"><span>Ideal para</span>Salud, estética, profesionales y gastronomía</p>
          </article>
          <article className="card">
            <CardTop n="05" tag="IA" />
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
                <circle cx="180" cy="60" r="26" style={BG2} />
                <circle className="sv-pulse" cx="180" cy="60" r="34" opacity=".35" />
                <path d="M180,47 Q182,58 193,60 Q182,62 180,73 Q178,62 167,60 Q178,58 180,47 Z" fill="currentColor" stroke="none" opacity=".85" />
                <g transform="translate(58 28)"><circle r="17" style={BG2} /><path d="M-7,-5 h14 v9 h-8 l-4,3 v-3 h-2 z" /></g>
                <g transform="translate(58 94)"><circle r="17" style={BG2} /><rect x="-7" y="-6" width="14" height="13" rx="1.5" /><line x1="-7" y1="-2" x2="7" y2="-2" /></g>
                <g transform="translate(302 28)"><circle r="17" style={BG2} /><rect x="-8" y="-5" width="16" height="11" rx="1.5" /><polyline points="-8,-5 0,1 8,-5" /></g>
                <g transform="translate(302 94)"><circle r="17" style={BG2} /><circle className="sv-spin" r="6" strokeDasharray="3 2.3" /><circle r="1.8" fill="currentColor" stroke="none" /></g>
              </svg>
            </div>
            <h3>Asistente con IA</h3>
            <p>Responde por vos en WhatsApp y en tu web, a cualquier hora, con la información y el tono de tu negocio.</p>
            <ul className="bullets"><li>Preguntas frecuentes, precios y horarios</li><li>Toma pedidos y turnos</li><li>Te pasa la charla cuando hace falta una persona</li></ul>
            <p className="ideal"><span>Ideal para</span>Negocios que reciben muchas consultas repetidas</p>
          </article>
        </div>
        <div className="wrap services-extra">
          <span className="se-plus" aria-hidden="true">+</span>
          <p><b>Mantenimiento mensual</b>Vos te ocupás de tu negocio y nosotros de que todo siga funcionando: cambios cuando los necesites, copias de seguridad y soporte directo por WhatsApp.</p>
        </div>
      </div>
    </section>
  );
}
