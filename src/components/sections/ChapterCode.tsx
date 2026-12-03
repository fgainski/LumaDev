export default function ChapterCode() {
  return (
    <section className="chapter-code" aria-labelledby="ch2t">
      <div className="cols" aria-hidden="true" />
      <div className="wrap code-grid">
        <div className="code-copy">
          <h2 className="code-title" id="ch2t">
            <span className="cl"><span>Código</span></span>
            <span className="cl">
              <span>que{" "}<em>funciona.</em></span>
            </span>
          </h2>
          <p>Rápida, liviana y pensada primero para el celular. Que se vea increíble y que además ande.</p>
          <a href="#proceso" className="chapter-link">Ver cómo trabajamos{" "}<span>→</span></a>
        </div>
        <div className="frame" aria-hidden="true">
          <span className="fc tl">+</span>
          <span className="fc tr">+</span>
          <span className="fc bl">+</span>
          <span className="fc br">+</span>
          <div className="frame-bar">
            <span className="fdots"><i /><i /><i /></span>
            <span className="ftab">tu-marca.html</span>
            <span className="fstat" id="fstat">Escribiendo</span>
          </div>
          <div className="frame-body">
            <pre className="code"><code><span className="ln"><b>{"1"}</b><span className="t"><i className="tk">{"<header"}</i>{" "}<i className="ta">{"class"}</i>{"="}<i className="ts">{"\"hero\""}</i><i className="tk">{">"}</i></span></span><span className="ln"><b>{"2"}</b><span className="t">{"  "}<i className="tk">{"<h1>"}</i>{"Tu marca, en movimiento."}<i className="tk">{"</h1>"}</i></span></span><span className="ln"><b>{"3"}</b><span className="t">{"  "}<i className="tk">{"<a"}</i>{" "}<i className="ta">{"class"}</i>{"="}<i className="ts">{"\"btn\""}</i><i className="tk">{">"}</i>{"Escribinos"}<i className="tk">{"</a>"}</i></span></span><span className="ln"><b>{"4"}</b><span className="t"><i className="tk">{"</header>"}</i></span></span><span className="ln"><b>{"5"}</b><span className="t"><i className="tk">{"<section"}</i>{" "}<i className="ta">{"class"}</i>{"="}<i className="ts">{"\"productos\""}</i><i className="tk">{">"}</i></span></span><span className="ln"><b>{"6"}</b><span className="t">{"  "}<i className="tk">{"<article"}</i>{" "}<i className="ta">{"class"}</i>{"="}<i className="ts">{"\"card\""}</i><i className="tk">{">"}</i>{"…"}<i className="tk">{"</article>"}</i></span></span><span className="ln"><b>{"7"}</b><span className="t"><i className="tk">{"</section>"}</i></span></span><span className="ln"><b>{"8"}</b><span className="t"><i className="tf">{"gsap"}</i>{"."}<i className="tf">{"from"}</i>{"("}<i className="ts">{"'.hero h1'"}</i>{", { y: "}<i className="ta">{"80"}</i>{" });"}</span></span><span className="ln"><b>{"9"}</b><span className="t"><i className="tc">{"// listo para publicar ✓"}</i></span></span></code></pre>
            <div className="pv">
              <div className="pv-nav"><b>tu marca</b><span /><span /><span /></div>
              <div className="pv-h">
                Tu marca,
                <br />
                <em>en movimiento.</em>
              </div>
              <div className="pv-btn">Escribinos</div>
              <div className="pv-cards"><i /><i /><i /></div>
              <div className="pv-ok">✓ Online</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
