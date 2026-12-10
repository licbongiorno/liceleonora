"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitHeading from "@/components/ui/SplitHeading";
import Button from "@/components/ui/Button";
import { vocationalSteps } from "@/lib/content";
import { contactHref } from "@/lib/site";

const NODES = [
  { x: 92, y: 60 },
  { x: 262, y: 172 },
  { x: 108, y: 292 },
  { x: 254, y: 412 },
  { x: 150, y: 536 },
];
const PATH = "M92 60C200 58 262 110 262 172S118 232 108 292 250 350 254 412 150 474 150 536";

/**
 * Narrativa de orientación vocacional: un recorrido que se dibuja con el
 * scroll y enciende cada estación (intereses → deseos → posibilidades →
 * expectativas → proyecto). En móvil se presenta como una línea vertical.
 */
export default function Vocational() {
  const root = useRef<HTMLElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    const list = steps.current;
    if (!el || !list) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items = Array.from(list.querySelectorAll<HTMLElement>(":scope > li"));
      items.forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });
      if (reduce) {
        gsap.set(el.querySelectorAll(".v-route"), { strokeDashoffset: 0 });
        return;
      }

      gsap.fromTo(
        el.querySelectorAll(".v-route"),
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: list, start: "top 62%", end: "bottom 70%", scrub: 0.6 },
        },
      );

      gsap.to(el.querySelector(".v-word"), {
        xPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="orientacion-vocacional"
      aria-labelledby="ov-title"
      className="relative overflow-clip bg-papel py-24 md:py-36"
    >
      {/* Palabra de fondo que se desliza */}
      {/* Texto decorativo como pseudo-elemento: no se lee ni se evalúa como contenido. */}
      <div
        aria-hidden="true"
        data-text="elegir · elegirse · elegir"
        className="v-word pointer-events-none absolute left-0 top-10 whitespace-nowrap font-serif text-[22vw] italic leading-none text-transparent [-webkit-text-stroke:1px_rgba(217,137,98,.28)] before:content-[attr(data-text)] md:top-16"
      />

      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p data-reveal="fade" className="eyebrow mb-6 text-terracota-deep">
              Orientación vocacional
            </p>
            <SplitHeading
              id="ov-title"
              text="Elegir un camino también implica descubrir quiénes somos."
              accent={["descubrir", "quiénes", "somos"]}
              className="max-w-[18ch] font-serif text-title tracking-[-0.015em] text-tinta"
            />
          </div>
          <p data-reveal="text" className="self-end text-[1.05rem] leading-[1.75] text-tierra lg:col-span-4">
            Una elección vocacional no es solo una carrera: pone en juego la historia, los vínculos y el modo en que cada persona se
            imagina en el futuro. Por eso el proceso no se reduce a un test.
          </p>
        </div>

        <div className="mt-20 grid gap-12 lg:mt-28 lg:grid-cols-12">
          {/* Mapa del recorrido (escritorio) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--header-h)+3rem)]">
              <svg viewBox="0 0 360 600" className="w-full max-w-[25rem]" fill="none" role="img" aria-label="Recorrido de la orientación vocacional en cinco momentos">
                <path d={PATH} stroke="rgba(102,86,76,.18)" strokeWidth="1.2" strokeDasharray="3 6" />
                <path className="v-route" d={PATH} pathLength={1} stroke="#D98962" strokeWidth="1.6" strokeLinecap="round" style={{ strokeDasharray: 1, strokeDashoffset: 1 }} />
                {NODES.map((n, i) => {
                  const on = i <= active;
                  const current = i === active;
                  const left = n.x < 180;
                  return (
                    <g key={i}>
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={current ? 26 : 0}
                        fill="rgba(163,177,138,.25)"
                        style={{ transition: "r .8s cubic-bezier(.16,1,.3,1)" }}
                      />
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={on ? 9 : 6}
                        fill={on ? (current ? "#475747" : "#D98962") : "#F7F3ED"}
                        stroke={on ? "transparent" : "rgba(102,86,76,.45)"}
                        style={{ transition: "all .6s cubic-bezier(.16,1,.3,1)" }}
                      />
                      <text
                        x={left ? n.x + 24 : n.x - 24}
                        y={n.y + 5}
                        textAnchor={left ? "start" : "end"}
                        className="font-serif"
                        fontSize="17"
                        fontStyle={current ? "italic" : "normal"}
                        fill={current ? "#2F2925" : "rgba(102,86,76,.75)"}
                        style={{ transition: "fill .5s" }}
                      >
                        {vocationalSteps[i].title}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Estaciones */}
          <ol ref={steps} className="relative lg:col-span-7">
            <span aria-hidden="true" className="absolute bottom-6 left-[1.1rem] top-6 w-px bg-tierra/15 lg:hidden" />
            {vocationalSteps.map((s, i) => (
              <li
                key={s.key}
                className={`relative flex gap-6 pb-16 transition-opacity duration-700 lg:min-h-[52vh] lg:pb-0 ${i === active ? "lg:opacity-100" : "lg:opacity-50"}`}
              >
                <span
                  aria-hidden="true"
                  className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-full font-serif text-sm italic transition-colors duration-500 lg:hidden ${
                    i <= active ? "bg-terracota text-tinta" : "bg-arena text-tierra"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="max-w-[34rem] lg:pt-4">
                  <p className="eyebrow mb-4 text-terracota-deep">
                    <span className="hidden lg:inline">0{i + 1} — </span>
                    {s.title}
                  </p>
                  <h3 className="font-serif text-[clamp(1.7rem,1.2rem+1.8vw,2.6rem)] leading-[1.15] text-tinta">{s.lead}</h3>
                  <p className="mt-5 text-[1.05rem] leading-[1.75] text-tierra">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* No es un test + reorientación */}
        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-12">
          <div data-reveal="text" className="relative overflow-hidden rounded-[2rem] bg-salvia-soft p-8 md:p-12 lg:col-span-7">
            <span aria-hidden="true" className="absolute -right-10 -top-10 size-40 rounded-full border border-bosque/20" />
            <p className="eyebrow mb-5 text-bosque">No es un test</p>
            <p className="max-w-[40ch] font-serif text-[clamp(1.35rem,1rem+1vw,1.9rem)] leading-[1.35] text-tinta">
              Es un proceso de encuentros para pensar la propia elección, con tiempo, información real y un espacio para escucharse.
            </p>
          </div>
          <div data-reveal="text" data-delay="0.1" className="flex flex-col justify-between gap-8 rounded-[2rem] border border-tierra/15 p-8 md:p-12 lg:col-span-5">
            <div>
              <p className="eyebrow mb-5 text-terracota-deep">Reorientación vocacional</p>
              <p className="text-[1.02rem] leading-[1.75] text-tierra">
                ¿Empezaste una carrera, un estudio o un trabajo que ya no te representa? Revisar una elección no es fracasar: es
                volver a preguntarse con lo que hoy sabés de vos.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href={contactHref("orientacion")} variant="dark">
                Consultar
              </Button>
              <Button href="/orientacion-vocacional-necochea" variant="ghost" icon="right">
                Ver el proceso
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
