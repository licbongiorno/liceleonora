"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Leaf } from "@/components/ui/Icons";

const ROWS = [
  ["Psicoterapia individual", "Terapia de pareja", "Orientación a familias", "Orientación vocacional", "Reorientación vocacional"],
  ["Presencial en Necochea", "Online para otras localidades", "Adultos jóvenes", "Adultos", "Adultos mayores", "Decisiones educativas"],
];

/**
 * Cinta de servicios en movimiento continuo. Su velocidad y dirección responden
 * al scroll (se acelera al bajar, se invierte al subir y las palabras se inclinan). Decorativa: los
 * servicios están descritos con detalle en sus secciones.
 */
export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const q = gsap.utils.selector(el);
    const ctx = gsap.context(() => {
      const tracks = gsap.utils.toArray<HTMLElement>(".mq-track", el);
      const loops = tracks.map((t, i) =>
        gsap.fromTo(t, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 38 + i * 6, ease: "none", repeat: -1 }),
      );

      let dir = 1;
      const skewTo = gsap.quickTo(q(".mq-word"), "skewX", { duration: 0.5, ease: "power3.out" });
      let settle: gsap.core.Tween | undefined;
      const skew = (val: number) => {
        skewTo(val);
        settle?.kill();
        settle = gsap.delayedCall(0.18, () => skewTo(0));
      };
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (v !== 0) dir = v > 0 ? 1 : -1;
          const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(v) / 400);
          loops.forEach((l) => gsap.to(l, { timeScale: dir * boost, duration: 0.25, overwrite: true }));
          loops.forEach((l) => gsap.to(l, { timeScale: dir, duration: 1.2, delay: 0.25, ease: "power2.out" }));
          // Las palabras se inclinan con la velocidad del scroll y vuelven a su lugar.
          skew(gsap.utils.clamp(-10, 10, v / -260));
        },
      });

      // Pausa fuera de pantalla para no gastar batería.
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => loops.forEach((l) => (self.isActive ? l.play() : l.pause())),
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="relative overflow-hidden py-8 md:py-14">
      <div>
      {ROWS.map((row, r) => (
        <div
          key={r}
          className={`flex overflow-hidden py-3 md:py-4 ${r === 0 ? "bg-bosque text-marfil" : "-mt-1 bg-arena text-tinta"}`}
        >
          <div className="mq-track flex shrink-0 will-change-transform">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {row.concat(row).map((w, i) => (
                  <span key={`${copy}-${i}`} className="flex items-center whitespace-nowrap">
                    <span
                      className={`mq-word inline-block px-6 font-serif text-[clamp(1.4rem,3.2vw,2.6rem)] leading-none md:px-10 ${i % 2 ? "italic" : ""} ${
                        r === 0 && i % 2 ? "text-naranja" : r === 1 && i % 2 ? "text-terracota-deep" : ""
                      }`}
                    >
                      {w}
                    </span>
                    <Leaf className={`w-3.5 shrink-0 md:w-4 ${r === 0 ? "text-salvia" : "text-terracota"}`} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}
