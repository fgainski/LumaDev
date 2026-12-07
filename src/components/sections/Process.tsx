import { rich } from "@/i18n/rich";
import type { Dict } from "@/i18n";

export default function Process({ t }: { t: Dict }) {
  const pr = t.process;
  return (
    <section className="process wrap" id="proceso">
      <div className="process-head">
        <h2 className="h2" data-reveal="">{rich(pr.title)}</h2>
        <p className="note" data-reveal="">{pr.note}</p>
      </div>
      <div className="steps" id="steps">
        <span className="steps-line" aria-hidden="true"><i id="stepsLine" /></span>
        <ol>
          {pr.steps.map(([title, text], i) => (
            <li className="step" key={title}>
              <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                {/* el paso de diseño lleva la etiqueta "Web sin costo" */}
                <h3>{title}{i === 1 && <>{" "}<span className="pill">{pr.freePill}</span></>}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
