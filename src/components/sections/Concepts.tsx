import { rich } from "@/i18n/rich";
import type { Dict } from "@/i18n";

export default function Concepts({ t }: { t: Dict }) {
  const k = t.concepts, c1 = k.c1, c2 = k.c2, c3 = k.c3;
  return (
    <section className="concepts wrap" id="conceptos">
      <div className="sec-head">
        <div>
          <h2 className="h2" data-reveal="">{rich(k.title)}</h2>
        </div>
      </div>
      <article className="concept">
        <div className="mock-wrap">
          <div className="mock">
            <div className="mock-bar"><i /><i /><i /><b>{c1.bar}</b></div>
            <div className="mock-screen">
              <div className="ms c1" aria-hidden="true">
                <div className="ms-page">
                  <section className="hs">
                    <div className="n">ÁMBAR NORTE<span>{c1.tagline}</span></div>
                    <h5>
                      {c1.h1}
                      <br />
                      <span>{c1.h2}</span>
                    </h5>
                    <p className="sub">{c1.sub}</p>
                    <div className="badge2">
                      {c1.badge[0]}
                      <br />
                      {c1.badge[1]}
                    </div>
                    <i className="bub" style={{left: "12%", animationDelay: "0s"}} />
                    <i className="bub" style={{left: "28%", animationDelay: "-2s", width: ".5em", height: ".5em"}} />
                    <i className="bub" style={{left: "46%", animationDelay: "-4.5s"}} />
                    <i className="bub" style={{left: "63%", animationDelay: "-1s", width: "1.1em", height: "1.1em"}} />
                    <i className="bub" style={{left: "80%", animationDelay: "-3.2s", width: ".5em", height: ".5em"}} />
                    <i className="bub" style={{left: "92%", animationDelay: "-5.6s"}} />
                  </section>
                  <section className="sec">
                    <h6>{c1.beersTitle}</h6>
                    <div className="beers">
                      {c1.beers.map(([n, d], i) => <div className="beer" key={n}><i className="glass" style={{background: ["#E8A33D", "#F2C94C", "#2B1A10", "#D9822B"][i]}} /><b>{n}</b><span>{d}</span></div>)}
                    </div>
                  </section>
                  <section className="sec">
                    <h6>{c1.agendaTitle}</h6>
                    {c1.events.map(([d, n, h]) => <div className="ev" key={d}><span className="d">{d}</span><b>{n}</b><em>{h}</em><i>{c1.book}</i></div>)}
                  </section>
                  <div className="foot"><strong>{c1.footQ}</strong><span>{c1.footCta}</span></div>
                </div>
              </div>
            </div>
          </div>
          <div className="phone ph-1" aria-hidden="true">
            <div className="ps ps1">
              <div className="pn">ÁMBAR NORTE<i /></div>
              <div className="pt">
                {c1.h1}
                <br />
                <span>{c1.h2}</span>
              </div>
              <div className="pg" />
              <div className="pb">{c1.phoneCta}</div>
            </div>
          </div>
        </div>
        <div className="concept-info">
          <span className="concept-num">01</span>
          <h3>{c1.name}</h3>
          <p className="concept-type">{c1.type}</p>
          <p className="desc">{c1.desc}</p>
          <p className="secs"><span>{k.sectionsLabel}</span>{c1.secs}</p>
          <ul className="tags">{c1.tags.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </article>
      <article className="concept rev">
        <div className="mock-wrap">
          <div className="mock">
            <div className="mock-bar"><i /><i /><i /><b>{c2.bar}</b></div>
            <div className="mock-screen">
              <div className="ms c2" aria-hidden="true">
                <div className="ms-page">
                  <section className="hs">
                    <div className="n"><span>{c2.navLeft}</span><b>MORA</b><span>{c2.cart}</span></div>
                    <h5>
                      {rich(c2.h[0])}
                      <br />
                      {rich(c2.h[1])}
                      <br />
                      {rich(c2.h[2])}
                    </h5>
                    <span className="link">{c2.link}</span>
                    <div className="p2" />
                    <div className="p1" />
                    <div className="strip"><span>{c2.strip + c2.strip}</span></div>
                  </section>
                  <section className="sec">
                    <div className="sec-h">
                      <h6>{rich(c2.bestTitle)}</h6>
                      <span>{c2.seeAll}</span>
                    </div>
                    <div className="grid">
                      <div className="item">
                        <div className="ph" style={{background: "linear-gradient(160deg,#d9cdbb,#a88e70)"}}><i>{c2.newBadge}</i></div>
                        <b>{c2.items[0][0]}</b>
                        <span>{c2.items[0][1]}</span>
                      </div>
                      <div className="item"><div className="ph" style={{background: "linear-gradient(200deg,#ece4d8,#c8b8a2)"}} /><b>{c2.items[1][0]}</b><span>{c2.items[1][1]}</span></div>
                      <div className="item"><div className="ph" style={{background: "linear-gradient(170deg,#9c8268,#5a4331)"}} /><b>{c2.items[2][0]}</b><span>{c2.items[2][1]}</span></div>
                      <div className="item"><div className="ph" style={{background: "linear-gradient(190deg,#b9ab98,#7f6a55)"}} /><b>{c2.items[3][0]}</b><span>{c2.items[3][1]}</span></div>
                    </div>
                  </section>
                  <section className="ed">
                    <div className="ph" />
                    <div className="tx">
                      <h6>
                        {rich(c2.madeIn[0])}
                        <br />
                        {rich(c2.madeIn[1])}
                      </h6>
                      <p>{c2.madeText}</p>
                      <span>{c2.madeLink}</span>
                    </div>
                  </section>
                  <section className="nl">
                    <h6>{rich(c2.nlTitle)}</h6>
                    <p>{c2.nlText}</p>
                    <div className="inp"><span>{c2.nlInput}</span><b>{c2.nlBtn}</b></div>
                  </section>
                </div>
              </div>
            </div>
          </div>
          <div className="phone ph-2" aria-hidden="true">
            <div className="ps ps2">
              <div className="pn">MORA<i /></div>
              <div className="pi" />
              <div className="pt">
                {rich(c2.phoneH[0])}
                <br />
                {rich(c2.phoneH[1])}
              </div>
              <div className="pb">{c2.phoneCta}</div>
            </div>
          </div>
        </div>
        <div className="concept-info">
          <span className="concept-num">02</span>
          <h3>{c2.name}</h3>
          <p className="concept-type">{c2.type}</p>
          <p className="desc">{c2.desc}</p>
          <p className="secs"><span>{k.sectionsLabel}</span>{c2.secs}</p>
          <ul className="tags">{c2.tags.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </article>
      <article className="concept">
        <div className="mock-wrap">
          <div className="mock">
            <div className="mock-bar"><i /><i /><i /><b>{c3.bar}</b></div>
            <div className="mock-screen">
              <div className="ms c3" aria-hidden="true">
                <div className="ms-page">
                  <section className="hs">
                    <div className="n"><b>plano.</b><span>{c3.navLinks}</span></div>
                    <div className="cube"><span /><span /><span /></div>
                    <h5>
                      {c3.h[0]}
                      <br />
                      {c3.h[1].replace(/\*.*\*/, "")}
                      <i>{c3.h[1].match(/\*(.*)\*/)?.[1]}</i>
                    </h5>
                    <div className="list">
                      {c3.list[0]}
                      <br />
                      {c3.list[1]}
                      <br />
                      {c3.list[2]}
                    </div>
                  </section>
                  <section className="sec">
                    <div className="sec-h"><h6>{c3.worksTitle}</h6><span>(03)</span></div>
                    <div className="works">
                      <div className="work big"><div className="img w1" /><b>{c3.works[0][0]}</b><span>{c3.works[0][1]}</span></div>
                      <div className="col">
                        <div className="work"><div className="img w2" /><b>{c3.works[1][0]}</b><span>{c3.works[1][1]}</span></div>
                        <div className="work"><div className="img w3" /><b>{c3.works[2][0]}</b><span>{c3.works[2][1]}</span></div>
                      </div>
                    </div>
                  </section>
                  <section className="sec">
                    <div className="sec-h"><h6>{c3.howTitle}</h6></div>
                    <div className="steps3">
                      {c3.steps.map(([b, p], i) => <div key={b}><i>0{i + 1}</i><b>{b}</b><p>{p}</p></div>)}
                    </div>
                  </section>
                  <div className="foot">
                    <strong>
                      {c3.foot[0]}
                      <br />
                      {c3.foot[1]}
                    </strong>
                    <span>{c3.footCta}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="phone ph-3" aria-hidden="true">
            <div className="ps ps3">
              <div className="pn">plano.<i /></div>
              <div className="pc"><span /><span /></div>
              <div className="pt">{c3.phoneH.replace(/\*.*\*/, "")}<b>{c3.phoneH.match(/\*(.*)\*/)?.[1]}</b></div>
              <div className="pb">{c3.phoneCta}</div>
            </div>
          </div>
        </div>
        <div className="concept-info">
          <span className="concept-num">03</span>
          <h3>{c3.name}</h3>
          <p className="concept-type">{c3.type}</p>
          <p className="desc">{c3.desc}</p>
          <p className="secs"><span>{k.sectionsLabel}</span>{c3.secs}</p>
          <ul className="tags">{c3.tags.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </article>
    </section>
  );
}
