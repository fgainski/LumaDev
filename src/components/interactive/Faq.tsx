"use client";

import { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FAQ } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpen((cur) => (cur === i ? null : i));
    // la altura de la página cambia: recalculamos las animaciones de scroll
    setTimeout(() => ScrollTrigger.refresh(), 650);
  };

  return (
    <section className="faq wrap" id="faq">
      <div className="faq-grid">
        <div className="faq-head">
          <h2 className="h2" data-reveal="">
            Lo que <em>siempre</em> nos preguntan.
          </h2>
          <p className="note" data-reveal="">¿Tenés otra duda? Escribinos y te respondemos.</p>
        </div>
        <div className="faq-list">
          {FAQ.map((item, i) => (
            <div className={"qa" + (open === i ? " open" : "")} key={item.q}>
              <button className="q" aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => toggle(i)}>
                {item.q}
                <span className="plus" aria-hidden="true" />
              </button>
              <div className="a" id={`a${i}`}>
                <div>
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
