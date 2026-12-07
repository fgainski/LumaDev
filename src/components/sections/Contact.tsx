import { WA_LINK } from "@/lib/config";

export default function Contact() {
  return (
    <section className="cta" id="contacto">
      <div className="floor" aria-hidden="true"><i /></div>
      <div className="wrap">
        <div className="cta-grid">
          <div>
            <h2 className="cta-title">
              <span className="line"><span>¿Empezamos</span></span>
              <span className="line">
                <span><em>tu proyecto?</em></span>
              </span>
            </h2>
            <p className="cta-sub" data-reveal="">Contanos tu idea. Si es una web, te mostramos el diseño sin costo y avanzamos solo cuando lo aprobás.</p>
          </div>
          <a className="big-btn magnetic" data-reveal="" href={WA_LINK} target="_blank" rel="noopener" data-wa="">Hablemos<span>↗</span></a>
        </div>
        <ul className="contacts">
          <li>
            <a href={WA_LINK} target="_blank" rel="noopener" data-wa="">
              <span className="c-l">WhatsApp<small>+54 9 11 3624-1612</small></span>
              <span>↗</span>
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/facundogainski/" target="_blank" rel="noopener">
              <span className="c-l">LinkedIn<small>/in/facundogainski</small></span>
              <span>↗</span>
            </a>
          </li>
          <li>
            <a href="mailto:fgainski@gmail.com?subject=Consulta%20LumaDev">
              <span className="c-l">Email<small>fgainski@gmail.com</small></span>
              <span>↗</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
