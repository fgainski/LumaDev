type Props = { n: string; name: string; side: string };

/** Línea divisoria con cruces "+" que abre cada sección: (01) Servicios · Lo que hacemos */
export default function SectionRule({ n, name, side }: Props) {
  return (
    <div className="sec-rule wrap" aria-hidden="true">
      <i>+</i>
      <span className="sr-n">({n})</span>
      <s />
      <span>{name}</span>
      <s />
      <span className="sr-side">{side}</span>
      <i>+</i>
    </div>
  );
}
