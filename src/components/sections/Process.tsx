export default function Process() {
  return (
    <section className="process wrap" id="proceso">
      <div className="process-head">
        <h2 className="h2" data-reveal="">De la idea a tu proyecto,{" "}<em>en cuatro pasos.</em></h2>
        <p className="note" data-reveal="">Un proceso claro, sin sorpresas: sabés en qué etapa está tu proyecto en todo momento.</p>
      </div>
      <div className="steps" id="steps">
        <span className="steps-line" aria-hidden="true"><i id="stepsLine" /></span>
        <ol>
          <li className="step">
            <span className="step-num">01</span>
            <div><h3>Charla</h3><p>Nos contás tu negocio y tus objetivos, y te recomendamos lo que de verdad te sirve: marca, web, tienda, turnos o asistente. Sin tecnicismos.</p></div>
          </li>
          <li className="step">
            <span className="step-num">02</span>
            <div>
              <h3>Diseño{" "}<span className="pill">Web sin costo</span></h3>
              <p>Te mostramos la propuesta (cómo se va a ver tu web, cómo va a responder tu asistente o las primeras ideas de tu marca) y la aprobás antes de avanzar. El diseño inicial de la web no tiene costo; la identidad de marca se presupuesta aparte.</p>
            </div>
          </li>
          <li className="step">
            <span className="step-num">03</span>
            <div><h3>Desarrollo</h3><p>Construimos todo: la web con sus animaciones, la tienda, la agenda o el asistente. Probamos cada detalle en el celular antes de entregarlo.</p></div>
          </li>
          <li className="step">
            <span className="step-num">04</span>
            <div><h3>Lanzamiento</h3><p>Publicamos, dejamos todo funcionando y te enseñamos a usarlo. Si querés, seguimos juntos con el plan de mantenimiento mensual.</p></div>
          </li>
        </ol>
      </div>
    </section>
  );
}
