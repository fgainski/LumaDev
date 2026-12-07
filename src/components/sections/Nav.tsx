import LumaMark from "@/components/LumaMark";
import { homePath, type Dict, type Lang } from "@/i18n";

export default function Nav({ t }: { t: Dict }) {
  const cur = t.lang as Lang;
  return (
    <header className="nav" id="nav">
      <a href="#top" className="logo" aria-label={t.nav.homeLabel}><LumaMark id="lm-nav" />luma<span className="logo-dev">dev</span></a>
      <nav className="nav-links" aria-label={t.nav.menuLabel}>
        {t.nav.links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <div className="nav-end">
        {/* selector de idioma: lleva a la misma página en el otro idioma */}
        <div className="lang" role="group" aria-label={t.langSwitch.label}>
          {(["es", "en"] as Lang[]).map((l, i) => (
            <span key={l} className="lang-item">
              {i > 0 && <i aria-hidden="true">/</i>}
              <a href={homePath(l)} hrefLang={l} lang={l} aria-label={t.langSwitch[l]} aria-current={l === cur ? "true" : undefined}>
                {l.toUpperCase()}
              </a>
            </span>
          ))}
        </div>
        <a href="#contacto" className="btn btn-ghost btn-sm magnetic">{t.nav.cta}</a>
      </div>
    </header>
  );
}
