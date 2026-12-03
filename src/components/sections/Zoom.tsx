export default function Zoom() {
  return (
    <section className="zoom" aria-label="Así se puede ver tu marca">
      <div className="zoom-stage">
        <div className="zoom-scene" aria-hidden="true"><i /><i /><i /><i /></div>
        <svg className="zoom-svg" aria-hidden="true">
          <defs>
            <mask id="zMask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect x="0" y="0" width="100%" height="100%" fill="#fff" />
              <g id="zG"><text id="zText" x="0" y="0" fill="#000">TU MARCA</text><rect id="zStem" x="0" y="0" width="0" height="0" fill="#000" /></g>
            </mask>
          </defs>
          <rect className="zoom-cover" x="0" y="0" width="100%" height="100%" mask="url(#zMask)" />
        </svg>
        <div className="zoom-hint"><span>Entrá a ver</span><i /></div>
      </div>
    </section>
  );
}
