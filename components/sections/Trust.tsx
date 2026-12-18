import { BadgeCheck, LockKeyhole, MessageCircleHeart, HeartHandshake } from "lucide-react";
import SplitHeading from "@/components/ui/SplitHeading";
import Button from "@/components/ui/Button";
import { contactChannelLabel, contactHref, hasWhatsApp, site } from "@/lib/site";

/**
 * Señales de confianza verificables y el recorrido del primer contacto.
 * Todo se apoya en datos reales del ejercicio profesional: no hay
 * testimonios, sellos ni promesas que no puedan sostenerse.
 */
const pillars = [
  {
    icon: BadgeCheck,
    title: "Profesional matriculada",
    text: `Licenciada en Psicología, ${site.matricula} de la ${site.regionFull}. También Psicopedagoga.`,
  },
  {
    icon: LockKeyhole,
    title: "Secreto profesional",
    text: "Lo que se habla en cada encuentro es confidencial, tanto en el consultorio como en la atención online.",
  },
  {
    icon: HeartHandshake,
    title: `${site.yearsClinical} años de práctica clínica`,
    text: `Y ${site.yearsInstitutional} años de trayectoria institucional junto a infancias, adolescencias y familias.`,
  },
  {
    icon: MessageCircleHeart,
    title: "Respuesta personal",
    text: "Cada consulta la leo y la respondo yo, sin intermediarios ni respuestas automáticas.",
  },
];

const steps = [
  {
    n: "01",
    title: "Escribime",
    text: `Por ${hasWhatsApp ? "WhatsApp, " : ""}Instagram o el formulario de esta página. Contame brevemente si tu consulta es de psicología u orientación.`,
  },
  {
    n: "02",
    title: "Coordinamos",
    text: "Te respondo de forma personal para acordar día, horario y modalidad: presencial en Necochea u online.",
  },
  {
    n: "03",
    title: "Primera entrevista",
    text: "Un primer encuentro para conocernos. Ahí te informo honorarios, frecuencia posible y cómo seguir.",
  },
];

export default function Trust() {
  return (
    <section id="confianza" aria-labelledby="confianza-title" className="relative overflow-hidden bg-papel py-16 md:py-36">
      <div aria-hidden="true" data-parallax="0.2" className="pointer-events-none absolute -right-40 top-10 size-[28rem] rounded-full bg-salvia-soft/60" />

      <div className="container-x relative">
        <div className="mb-14 max-w-3xl md:mb-20">
          <p data-reveal="fade" className="eyebrow mb-6 text-terracota-deep">
            Confianza
          </p>
          <SplitHeading
            id="confianza-title"
            text="Un espacio serio, cuidado y confidencial."
            accent={["cuidado", "confidencial"]}
            className="font-serif text-title tracking-[-0.015em] text-tinta"
          />
        </div>

        <ul data-reveal="stagger" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              data-tilt
              className="group relative overflow-hidden rounded-[1.75rem] border border-tierra/12 bg-marfil p-7 transition-[box-shadow,border-color] duration-700 ease-[var(--ease-out-expo)] hover:border-terracota/40 hover:shadow-[0_30px_60px_-40px_rgba(47,41,37,.55)]"
            >
              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 size-32 scale-0 rounded-full bg-arena transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-100"
              />
              <span className="relative mb-8 grid size-12 place-items-center rounded-full bg-bosque text-marfil transition-[background-color,rotate] duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-[-8deg] group-hover:bg-terracota group-hover:text-tinta">
                <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="relative font-serif text-[1.45rem] leading-tight text-tinta">{title}</h3>
              <p className="relative mt-3 text-[0.97rem] leading-relaxed text-tierra">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h3 data-reveal="fade" className="eyebrow mb-5 text-tierra">
              Cómo empezar
            </h3>
            <p data-reveal="text" className="max-w-[26ch] font-serif text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.15] text-tinta">
              Dar el primer paso es más simple de lo que parece.
            </p>
            <div data-reveal="text" className="mt-8">
              <Button href={contactHref("general")} variant="dark">
                Escribir por {contactChannelLabel}
              </Button>
            </div>
          </div>

          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-6 lg:col-span-8">
            <svg aria-hidden="true" viewBox="0 0 900 40" preserveAspectRatio="none" fill="none" className="pointer-events-none absolute left-0 top-6 hidden h-10 w-full text-terracota/70 md:block">
              <path data-draw pathLength={1} d="M10 20C150 0 300 40 450 20S750 0 890 20" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            {steps.map((s, i) => (
              <li key={s.n} data-reveal="text" data-delay={String(i * 0.15)} className="relative">
                <span className="relative z-10 mb-6 grid size-14 place-items-center rounded-full border border-terracota/40 bg-papel font-serif text-lg italic text-terracota-deep">
                  {s.n}
                </span>
                <h4 className="font-serif text-2xl text-tinta">{s.title}</h4>
                <p className="mt-3 max-w-[30ch] text-[0.97rem] leading-relaxed text-tierra">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <p data-reveal="fade" className="mt-16 max-w-2xl border-l border-terracota/50 pl-5 text-[0.9rem] text-tierra">
          Este no es un servicio de urgencias. Ante una situación de riesgo, comunicate con el 911 o acercate a la guardia del hospital más
          cercano.
        </p>
      </div>
    </section>
  );
}
