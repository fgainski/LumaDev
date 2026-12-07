import type { Dict } from "@/i18n";

export default function Zoom({ t }: { t: Dict }) {
  return (
    <section className="zoom" aria-label={t.zoom.label}>
      <div className="zoom-stage">
        <div className="zoom-scene" aria-hidden="true"><i /><i /><i /><i /></div>
        <svg className="zoom-svg" aria-hidden="true">
          <defs>
            <mask id="zMask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect x="0" y="0" width="100%" height="100%" fill="#fff" />
              <g id="zG"><text id="zText" x="0" y="0" fill="#000">{t.zoom.word}</text><rect id="zStem" x="0" y="0" width="0" height="0" fill="#000" /></g>
            </mask>
          </defs>
          <rect className="zoom-cover" x="0" y="0" width="100%" height="100%" mask="url(#zMask)" />
        </svg>
        <div className="zoom-hint"><span>{t.zoom.hint}</span><i /></div>
      </div>
    </section>
  );
}
