import { rich } from "@/i18n/rich";
import type { Dict } from "@/i18n";

/** El manifiesto se ilumina palabra por palabra. Las palabras entre *asteriscos* van en cursiva con degradé (texto en src/i18n). */
export default function ChapterDesign({ t }: { t: Dict }) {
  return (
    <section className="chapter" id="estudio" aria-labelledby="ch1t">
      <div className="chapter-bridge" aria-hidden="true"><i /></div>
      <div className="floor" aria-hidden="true"><i /></div>
      <div className="beam-glow" aria-hidden="true" />
      <div className="chapter-head">
        <h2 className="chapter-title" id="ch1t">
          {t.design.title.map((line, i) => <span className="cl" key={i}><span>{rich(line)}</span></span>)}
        </h2>
        <canvas className="beam" aria-hidden="true" />
      </div>
      <div className="wrap chapter-foot">
        <p className="chapter-manifest" id="manifest">
          {t.design.manifest.split(" ").map((w, i) => {
            const m = w.match(/^\*(.+?)\*(.*)$/);
            return (
              <span key={i}>
                <span className="w">{m ? <><em>{m[1]}</em>{m[2]}</> : w}</span>{" "}
              </span>
            );
          })}
        </p>
        <a href="#servicios" className="chapter-link" data-reveal="">{t.design.link}{" "}<span>→</span></a>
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
