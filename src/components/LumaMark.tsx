/** Símbolo de LumaDev: media luna con un punto de luz. `id` tiene que ser único en la página (lo usan el degradé y la máscara). */
export default function LumaMark({ id }: { id: string }) {
  return (
    <svg className="mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D4DAFF" />
          <stop offset="1" stopColor="#A5B4FC" />
        </linearGradient>
        <mask id={`${id}-m`}>
          <rect width="40" height="40" fill="#fff" />
          <circle cx="28" cy="14" r="15" fill="#000" />
        </mask>
      </defs>
      <circle cx="20" cy="20" r="18" fill={`url(#${id}-g)`} mask={`url(#${id}-m)`} />
      <circle className="mark-dot" cx="31" cy="27" r="3.2" fill="#5EEAD4" />
    </svg>
  );
}
