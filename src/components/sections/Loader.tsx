export default function Loader() {
  return (
    <div className="loader" id="loader" aria-hidden="true">
      <div className="loader-word"><span>L</span><span>u</span><span>m</span><span>a</span><span className="g">D</span><span className="g">e</span><span className="g">v</span></div>
      <div className="loader-meta">
        <span>Diseño y desarrollo · Buenos Aires</span>
        <span className="loader-count"><span id="count">000</span></span>
      </div>
      <div className="loader-bar"><i id="bar" /></div>
    </div>
  );
}
