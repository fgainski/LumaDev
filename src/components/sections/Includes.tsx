import { rich } from "@/i18n/rich";
import type { Dict } from "@/i18n";

/** Lo que viene en cada proyecto, sea marca, web, tienda, turnos o asistente (textos en src/i18n). */
export default function Includes({ t }: { t: Dict }) {
  const inc = t.includes;
  return (
    <section className="includes wrap">
      <div className="sec-head">
        <div>
          <h2 className="h2" data-reveal="">{rich(inc.title)}</h2>
        </div>
        <p className="note" data-reveal="">{inc.note}</p>
      </div>
      <ul className="inc-grid">
        {inc.items.map(([title, text]) => (
          <li key={title}>
            <span className="inc-ico" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 8.5l3.2 3L13 4.5" /></svg>
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
