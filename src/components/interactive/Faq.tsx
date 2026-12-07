"use client";

import { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { rich } from "@/i18n/rich";
import type { Dict } from "@/i18n";

export default function Faq({ t }: { t: Dict["faq"] }) {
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
          <h2 className="h2" data-reveal="">{rich(t.title)}</h2>
          <p className="note" data-reveal="">{t.note}</p>
        </div>
        <div className="faq-list">
          {t.items.map((item, i) => (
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
