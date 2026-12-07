"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { createScope } from "@/effects/scope";
import { initWaves } from "@/effects/waves";
import { initAurora } from "@/effects/aurora";
import { initFloors } from "@/effects/floor";
import { initOrb, initBeams } from "@/effects/scenes3d";
import { initZoomLayout } from "@/effects/zoom";
import { initUI } from "@/effects/ui";
import { initMotion } from "@/effects/motion";

/**
 * Arranca todas las animaciones de la página una vez que el HTML ya está montado,
 * y las limpia al desmontar (listeners, loops, WebGL, ScrollTriggers y scroll suave).
 */
export default function SiteEffects() {
  useEffect(() => {
    const ac = new AbortController();
    const scope = createScope(ac.signal);

    initAurora(scope);
    initFloors(scope);
    initWaves(scope);
    const O = initOrb(scope);
    const beams = initBeams(scope);
    const zoom = initZoomLayout(scope);
    initUI(scope);
    const ctx = gsap.context(() => initMotion(scope, { O, beams, zoom }));

    return () => {
      ac.abort();
      ctx.revert();
    };
  }, []);

  return null;
}
