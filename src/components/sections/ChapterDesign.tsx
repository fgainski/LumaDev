/** Texto que se ilumina palabra por palabra. Las palabras entre *asteriscos* van en cursiva con degradé. */
const MANIFEST =
  "Una web no es un trámite: es la primera impresión de tu marca. Por eso diseñamos cada página como una experiencia, con *movimiento,* con *intención* y con detalles que hacen que te recuerden.";

export default function ChapterDesign() {
  return (
    <section className="chapter" id="estudio" aria-labelledby="ch1t">
      <div className="chapter-bridge" aria-hidden="true"><i /></div>
      <div className="floor" aria-hidden="true"><i /></div>
      <div className="beam-glow" aria-hidden="true" />
      <div className="chapter-head">
        <h2 className="chapter-title" id="ch1t">
          <span className="cl"><span>Diseño que</span></span>
          <span className="cl">
            <span><em>brilla.</em></span>
          </span>
        </h2>
        <canvas className="beam" aria-hidden="true" />
      </div>
      <div className="wrap chapter-foot">
        <p className="chapter-manifest" id="manifest">
          {MANIFEST.split(" ").map((w, i) => {
            const m = w.match(/^\*(.+?)\*(.*)$/);
            return (
              <span key={i}>
                <span className="w">{m ? <><em>{m[1]}</em>{m[2]}</> : w}</span>{" "}
              </span>
            );
          })}
        </p>
        <a href="#servicios" className="chapter-link" data-reveal="">Ver servicios{" "}<span>→</span></a>
      </div>
      {/* Datos ($0, 1, 100%, 24/7) ocultos por ahora. Para mostrarlos de nuevo, sacá este comentario.
      <div className="wrap stats">
        <div className="stat" data-reveal="">
          <b><sup>$</sup><span className="num" data-to="0">0</span></b>
          <span>Diseño inicial de tu web: lo ves antes de decidir.</span>
        </div>
        <div className="stat" data-reveal=""><b>1</b><span>Contacto directo, del diseño al lanzamiento.</span></div>
        <div className="stat" data-reveal="">
          <b><span className="num" data-to="100">100</span><sup>%</sup></b>
          <span>A medida. Cero plantillas.</span>
        </div>
        <div className="stat" data-reveal=""><b>24/7</b><span>Tu web trabajando mientras dormís.</span></div>
      </div>
      */}
    </section>
  );
}
