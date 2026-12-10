"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { Faq as FaqItem } from "@/lib/content";

export default function Faq({
  items,
  title = "Preguntas frecuentes",
  intro,
  id = "preguntas",
}: {
  items: FaqItem[];
  title?: string;
  intro?: string;
  id?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p data-reveal="fade" className="eyebrow mb-6 text-terracota-deep">
            Antes de escribir
          </p>
          <h2 id={`${id}-title`} data-reveal="text" className="font-serif text-[clamp(2rem,1.4rem+2vw,3rem)] leading-[1.1] text-tinta">
            {title}
          </h2>
          {intro ? (
            <p data-reveal="text" className="mt-6 max-w-[36ch] text-[1rem] leading-[1.75] text-tierra">
              {intro}
            </p>
          ) : null}
        </div>

        <ul data-reveal="stagger" className="border-t border-tierra/20 lg:col-span-8">
          {items.map((f, i) => {
            const isOpen = open === i;
            const btnId = `${base}-b${i}`;
            const panelId = `${base}-p${i}`;
            return (
              <li key={f.q} className="border-b border-tierra/20">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className={`font-serif text-[1.2rem] leading-snug transition-colors duration-500 md:text-[1.35rem] ${isOpen ? "text-terracota-deep" : "text-tinta group-hover:text-terracota-deep"}`}>
                      {f.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[var(--ease-out-expo)] ${
                        isOpen ? "rotate-45 border-bosque bg-bosque text-marfil" : "border-tierra/30 text-tinta group-hover:border-bosque"
                      }`}
                    >
                      <Plus size={16} strokeWidth={1.6} />
                    </span>
                  </button>
                </h3>
                {/* Las respuestas siempre están en el DOM: indexables por buscadores y motores de IA. */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-out-expo)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[62ch] pb-7 pr-12 text-[1.02rem] leading-[1.75] text-tierra">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
