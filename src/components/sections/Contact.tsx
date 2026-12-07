import { waLink, CONTACT } from "@/lib/config";
import { rich } from "@/i18n/rich";
import type { Dict } from "@/i18n";

export default function Contact({ t }: { t: Dict }) {
  const wa = waLink(t.waText);
  return (
    <section className="cta" id="contacto">
      <div className="floor" aria-hidden="true"><i /></div>
      <div className="wrap">
        <div className="cta-grid">
          <div>
            <h2 className="cta-title">
              {t.contact.title.map((line, i) => <span className="line" key={i}><span>{rich(line)}</span></span>)}
            </h2>
            <p className="cta-sub" data-reveal="">{t.contact.sub}</p>
          </div>
          <a className="big-btn magnetic" data-reveal="" href={wa} target="_blank" rel="noopener" data-wa="">{t.contact.cta}<span>↗</span></a>
        </div>
        <ul className="contacts">
          <li>
            <a href={wa} target="_blank" rel="noopener" data-wa="">
              <span className="c-l">WhatsApp<small>+54 9 11 3624-1612</small></span>
              <span>↗</span>
            </a>
          </li>
          <li>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener">
              <span className="c-l">LinkedIn<small>/in/facundogainski</small></span>
              <span>↗</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(t.emailSubject)}`}>
              <span className="c-l">Email<small>{CONTACT.email}</small></span>
              <span>↗</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
