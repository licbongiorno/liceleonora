import { MapPin, Video, ArrowUpRight } from "lucide-react";
import SplitHeading from "@/components/ui/SplitHeading";
import { contactHref, site } from "@/lib/site";

const cards = [
  {
    icon: MapPin,
    kicker: "Presencial",
    title: `Consultorio en ${site.locality}`,
    text: "Zona centro y playa. La dirección exacta se comparte al coordinar el primer encuentro. Una opción cercana también para quienes viven en Quequén.",
    tone: "bg-arena",
    blob: "bg-terracota/35",
    cta: "Consultar turno presencial",
    message: "Hola Eleonora, te escribo desde tu web. Me gustaría consultar por un turno presencial en Necochea.",
  },
  {
    icon: Video,
    kicker: "Online",
    title: "Atención por videollamada",
    text: "Para personas de otras localidades o que prefieren no trasladarse. El mismo encuadre, la misma confidencialidad y continuidad que en el consultorio.",
    tone: "bg-salvia-soft",
    blob: "bg-salvia/60",
    cta: "Consultar atención online",
    message: "Hola Eleonora, te escribo desde tu web. Me gustaría consultar por atención online.",
  },
];

export default function Modality() {
  return (
    <section id="modalidad" aria-labelledby="modalidad-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-reveal="fade" className="eyebrow mb-6 text-terracota-deep">
              Modalidad
            </p>
            <SplitHeading
              id="modalidad-title"
              text="En el consultorio o a la distancia, con el mismo cuidado."
              accent={["cuidado"]}
              className="max-w-[18ch] font-serif text-title tracking-[-0.015em] text-tinta"
            />
          </div>
        </div>

        <ul data-reveal="stagger" className="grid gap-5 md:grid-cols-2">
          {cards.map((c) => (
            <li key={c.kicker}>
              <a
                href={contactHref("general", c.message)}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-[2.25rem] p-8 transition-[translate,box-shadow] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-36px_rgba(47,41,37,.55)] md:p-12 ${c.tone}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-24 -right-24 size-72 rounded-full transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.6] ${c.blob}`}
                />
                <span className="relative flex items-center justify-between">
                  <span className="grid size-14 place-items-center rounded-full bg-marfil text-bosque transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-[-8deg] group-hover:scale-110">
                    <c.icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="eyebrow text-tierra">{c.kicker}</span>
                </span>
                <span className="relative mt-16 block">
                  <span className="block font-serif text-[clamp(1.9rem,1.3rem+1.6vw,2.7rem)] leading-tight text-tinta">{c.title}</span>
                  <span className="mt-5 block max-w-[42ch] text-[1.02rem] leading-[1.75] text-tierra">{c.text}</span>
                  <span className="mt-8 inline-flex items-center gap-2 text-[0.95rem] font-medium text-tinta">
                    <span className="link-underline">{c.cta}</span>
                    <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <ul
          data-reveal="fade"
          aria-label="Condiciones de atención"
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[0.92rem] text-tierra"
        >
          {["Atención particular", "Sin obras sociales ni prepagas", "Disponibilidad limitada de turnos"].map((t) => (
            <li key={t} className="flex items-center gap-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-terracota" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
