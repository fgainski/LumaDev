export default function Process() {
  return (
    <section className="process wrap" id="proceso">
      <div className="process-head">
        <h2 className="h2" data-reveal="">De la idea a tu web,{" "}<em>en cuatro pasos.</em></h2>
        <p className="note" data-reveal="">Un proceso claro, sin sorpresas: sabés en qué etapa está tu proyecto en todo momento.</p>
      </div>
      <div className="steps" id="steps">
        <span className="steps-line" aria-hidden="true"><i id="stepsLine" /></span>
        <ol>
          <li className="step">
            <span className="step-num">01</span>
            <div><h3>Charla</h3><p>Nos contás tu negocio, tus objetivos y lo que te imaginás. Sin tecnicismos.</p></div>
          </li>
          <li className="step">
            <span className="step-num">02</span>
            <div>
              <h3>Diseño{" "}<span className="pill">Sin costo</span></h3>
              <p>Te mostramos la propuesta visual y la aprobás antes de que se programe nada.</p>
            </div>
          </li>
          <li className="step">
            <span className="step-num">03</span>
            <div><h3>Desarrollo</h3><p>Programamos las animaciones, hacemos los ajustes y probamos todo en celular para que se vea perfecta en cualquier pantalla.</p></div>
          </li>
          <li className="step">
            <span className="step-num">04</span>
            <div><h3>Lanzamiento</h3><p>Publicamos tu web y la dejamos funcionando. Si querés, seguimos juntos con el plan de mantenimiento mensual.</p></div>
          </li>
        </ol>
      </div>
    </section>
  );
}
