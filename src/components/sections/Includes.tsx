/** Lo que viene en cada proyecto, sea marca, web, tienda, turnos o asistente. */
const ITEMS: [string, string][] = [
  ["Diseño a medida", "Pensado desde cero para tu negocio. Cero plantillas."],
  ["Pensado para el celular", "Todo se ve y funciona perfecto donde están tus clientes."],
  ["Animaciones", "Movimiento suave que hace que tu marca se recuerde."],
  ["Todo a tu WhatsApp", "Consultas, pedidos y turnos te llegan a un toque."],
  ["Listo para Google", "SEO básico para que te encuentren cuando te buscan."],
  ["Te enseñamos a usarlo", "Una guía simple para manejar tu tienda, tu agenda o tu asistente."],
  ["Dominio y hosting", "Si tu proyecto tiene web, ya están en el precio."],
  ["Pagos y datos seguros", "Conexión https desde el primer día y, si vendés, cobros con Mercado Pago."],
];

export default function Includes() {
  return (
    <section className="includes wrap">
      <div className="sec-head">
        <div>
          <h2 className="h2" data-reveal="">Todo lo que tu proyecto necesita,{" "}<em>incluido.</em></h2>
        </div>
        <p className="note" data-reveal="">Cada proyecto sale listo para usar. Sin extras escondidos ni letra chica.</p>
      </div>
      <ul className="inc-grid">
        {ITEMS.map(([title, text]) => (
          <li key={title}>
            <span className="inc-ico" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 8.5l3.2 3L13 4.5" /></svg>
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
