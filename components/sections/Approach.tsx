import SplitHeading from "@/components/ui/SplitHeading";
import { approachPillars } from "@/lib/content";

export default function Approach() {
  return (
    <section id="enfoque" aria-labelledby="enfoque-title" className="on-dark relative overflow-hidden bg-bosque text-marfil">
      {/* Separador orgánico superior */}
      <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 -top-px h-16 w-full text-papel md:h-24">
        <path d="M0 0h1440v40c-220 70-470 80-760 40S200 40 0 90V0Z" fill="currentColor" />
      </svg>

      {/* Círculos concéntricos */}
      <div aria-hidden="true" data-parallax="0.25" className="pointer-events-none absolute -right-48 top-24 md:-right-24">
        {[44, 34, 24, 14].map((s, i) => (
          <span
            key={s}
            className="absolute rounded-full border border-arena/15"
            style={{ width: `${s}rem`, height: `${s}rem`, top: `${(44 - s) / 2}rem`, right: `${(44 - s) / 2}rem` }}
          >
            {i === 3 ? <span className="absolute inset-[30%] rounded-full bg-terracota/30" /> : null}
          </span>
        ))}
      </div>

      <div className="container-x relative py-32 md:py-44">
        <div className="max-w-[60rem]">
          <p data-reveal="fade" className="eyebrow mb-6 text-salvia">
            Enfoque
          </p>
          <SplitHeading
            id="enfoque-title"
            text="Mirar a cada persona en su singularidad y en su contexto."
            accent={["singularidad", "contexto"]}
            accentClassName="italic text-naranja"
            className="font-serif text-title tracking-[-0.015em] text-marfil"
          />
          <p data-reveal="text" className="mt-10 max-w-[56ch] text-lead text-arena/85">
            Mi trabajo se inscribe en el psicoanálisis, leído en clave social y con perspectiva de derechos. No hay fórmulas iguales
            para todos: hay personas, historias y contextos que merecen ser escuchados en su complejidad.
          </p>
        </div>

        <ol data-reveal="stagger" className="mt-20 grid gap-px overflow-hidden rounded-[2rem] bg-arena/15 md:mt-28 md:grid-cols-3">
          {approachPillars.map((p) => (
            <li key={p.n} className="group relative bg-bosque p-8 transition-colors duration-700 hover:bg-bosque-deep md:p-10">
              <span className="font-serif text-sm italic text-naranja">{p.n}</span>
              <h3 className="mt-10 font-serif text-[1.9rem] leading-tight text-marfil">{p.title}</h3>
              <span aria-hidden="true" className="mt-6 block h-px w-10 bg-terracota transition-[width] duration-700 ease-[var(--ease-out-expo)] group-hover:w-24" />
              <p className="mt-6 text-[1rem] leading-[1.75] text-arena/85">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Separador orgánico inferior */}
      <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-16 w-full text-marfil md:h-24">
        <path d="M0 120h1440V60c-260-60-520-50-780 0S220 100 0 40v80Z" fill="currentColor" />
      </svg>
    </section>
  );
}
