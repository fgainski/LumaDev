export default function Nav() {
  return (
    <header className="nav" id="nav">
      <a href="#top" className="logo" aria-label="LumaDev, inicio">Luma<em>Dev</em></a>
      <nav className="nav-links" aria-label="Principal"><a href="#estudio">Estudio</a><a href="#servicios">Servicios</a><a href="#conceptos">Conceptos</a><a href="#proceso">Proceso</a><a href="#proba">Probá</a><a href="#faq">FAQ</a></nav>
      <a href="#contacto" className="btn btn-ghost btn-sm magnetic">Hablemos</a>
    </header>
  );
}
