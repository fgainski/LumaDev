import type { Dict } from "@/i18n";

export default function Footer({ t }: { t: Dict }) {
  return (
    <footer className="footer">
      <div className="wrap footer-top"><span>© 2026 LumaDev</span><span>{t.footer.location}</span><a href="#top">{t.footer.top}</a></div>
      <div className="footer-word" aria-hidden="true"><span>l</span><span>u</span><span>m</span><span>a</span><span className="g s">d</span><span className="g s">e</span><span className="g s">v</span></div>
    </footer>
  );
}
