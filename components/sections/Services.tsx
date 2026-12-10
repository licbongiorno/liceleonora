import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SplitHeading from "@/components/ui/SplitHeading";
import Button from "@/components/ui/Button";
import { psychology, orientation } from "@/lib/content";
import { contactHref, contactChannelLabel } from "@/lib/site";

function ServiceItem({
  name,
  text,
  href,
  dark = false,
}: {
  name: string;
  text: string;
  href: string;
  dark?: boolean;
}) {
  return (
    <li>
      <Link
        href={href}
        className={`group/item relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-[1.75rem] border p-7 transition-[background-color,border-color,translate,box-shadow] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1 ${
          dark
            ? "border-marfil/15 hover:border-marfil/30 hover:bg-marfil/[.06] hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,.5)]"
            : "border-tierra/15 bg-marfil/40 hover:border-transparent hover:bg-marfil hover:shadow-[0_24px_50px_-30px_rgba(47,41,37,.45)]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute -right-10 -top-10 size-28 scale-0 rounded-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/item:scale-100 ${
            dark ? "bg-terracota/25" : "bg-salvia/35"
          }`}
        />
        <span className="relative flex items-start justify-between gap-4">
          <span className={`font-serif text-[1.5rem] leading-tight ${dark ? "text-marfil" : "text-tinta"}`}>{name}</span>
          <span
            aria-hidden="true"
            className={`grid size-9 shrink-0 place-items-center rounded-full opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] -translate-x-2 translate-y-2 group-hover/item:translate-x-0 group-hover/item:translate-y-0 group-hover/item:opacity-100 ${
              dark ? "bg-terracota text-tinta" : "bg-bosque text-marfil"
            }`}
          >
            <ArrowUpRight size={16} strokeWidth={1.8} />
          </span>
        </span>
        <span className={`relative text-[0.98rem] leading-relaxed ${dark ? "text-arena/85" : "text-tierra"}`}>{text}</span>
      </Link>
    </li>
  );
}

export default function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-16 grid gap-8 md:mb-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-reveal="fade" className="eyebrow mb-6 text-terracota-deep">
              Servicios
            </p>
            <SplitHeading
              id="servicios-title"
              text="Dos áreas de trabajo, una misma forma de escuchar."
              accent={["escuchar"]}
              className="max-w-[18ch] font-serif text-title tracking-[-0.015em] text-tinta"
            />
          </div>
          <p data-reveal="text" className="self-end text-[1.05rem] leading-[1.75] text-tierra lg:col-span-5">
            La psicología clínica y la orientación son espacios distintos, con objetivos propios. Elegí el que se acerque a tu
            pregunta; si no estás segura o seguro, escribime y lo pensamos.
          </p>
        </div>

        {/* PSICOLOGÍA */}
        <article aria-labelledby="psicologia-title" className="relative overflow-hidden rounded-[2.5rem] bg-arena px-6 py-14 md:px-14 md:py-20">
          <div aria-hidden="true" data-parallax="0.2" className="pointer-events-none absolute -right-24 -top-24 size-[26rem] rounded-full bg-naranja/30" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-8 top-40 size-40 rounded-full border border-terracota/30" />

          <div className="relative grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-8 flex items-center gap-4">
                <span className="font-serif text-5xl italic text-terracota-deep">01</span>
                <span className="eyebrow text-tierra">Psicología clínica</span>
              </p>
              <SplitHeading
                as="h3"
                id="psicologia-title"
                text={psychology.title}
                accent={["palabras"]}
                className="font-serif text-[clamp(1.9rem,1.2rem+2.2vw,3rem)] leading-[1.12] tracking-[-0.01em] text-tinta"
              />
              <ul data-reveal="stagger" aria-label="Población" className="mt-8 flex flex-wrap gap-2">
                {psychology.population.map((p) => (
                  <li key={p} className="rounded-full border border-tierra/25 px-4 py-1.5 text-sm text-tinta">
                    {p}
                  </li>
                ))}
              </ul>
              <p data-reveal="text" className="mt-8 max-w-[44ch] text-[1rem] leading-[1.75] text-tierra">
                Presencial en Necochea u online. Un trabajo a medida de cada consulta, con encuentros regulares y un encuadre claro
                desde el inicio.
              </p>
              <div data-reveal="text" className="mt-10 flex flex-wrap gap-3">
                <Button href={contactHref("psicologia")} variant="dark" ariaLabel={`Consultar por psicología vía ${contactChannelLabel}`}>
                  Consultar por psicología
                </Button>
                <Button href="/psicologia-necochea" variant="ghost" icon="right">
                  Más sobre psicología
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul data-reveal="stagger" className="grid gap-4 md:grid-cols-2">
                {psychology.services.map((s, i) => (
                  <ServiceItem key={s.name} {...s} href={`/psicologia-necochea#${["individual", "pareja", "familias"][i]}`} />
                ))}
                <li className="flex flex-col justify-center rounded-[1.75rem] bg-bosque p-7 text-marfil">
                  <p className="eyebrow mb-4 text-salvia">Motivos de consulta</p>
                  <p className="font-serif text-[1.05rem] leading-[1.7] text-arena">
                    {psychology.topics.join(" · ")}
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </article>

        {/* Conector visual entre áreas */}
        <div aria-hidden="true" className="relative flex h-24 justify-center md:h-32">
          <svg viewBox="0 0 40 120" className="h-full" fill="none">
            <path data-draw pathLength={1} d="M20 0c-14 30 14 60 0 90s0 30 0 30" stroke="#A3B18A" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>

        {/* PSICOPEDAGOGÍA Y ORIENTACIÓN */}
        <article
          aria-labelledby="orientacion-title"
          className="on-dark relative overflow-hidden rounded-[2.5rem] bg-bosque px-6 py-14 text-marfil md:px-14 md:py-20"
        >
          <div aria-hidden="true" data-parallax="0.2" className="pointer-events-none absolute -bottom-32 -left-24 size-[28rem] rounded-full bg-salvia/20" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-24 left-56 size-24 rounded-full border border-arena/20" />

          <div className="relative grid gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <ul data-reveal="stagger" className="grid gap-4 md:grid-cols-2">
                {orientation.services.map((s, i) => (
                  <ServiceItem
                    key={s.name}
                    {...s}
                    dark
                    href={i === 1 || i === 2 ? "/orientacion-vocacional-necochea" : "/psicopedagoga-necochea"}
                  />
                ))}
              </ul>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5 lg:pl-6">
              <p className="mb-8 flex items-center gap-4">
                <span className="font-serif text-5xl italic text-naranja">02</span>
                <span className="eyebrow text-arena/80">Psicopedagogía y orientación</span>
              </p>
              <SplitHeading
                as="h3"
                id="orientacion-title"
                text={orientation.title}
                accent={["posibilidades"]}
                accentClassName="italic text-naranja"
                className="font-serif text-[clamp(1.9rem,1.2rem+2.2vw,3rem)] leading-[1.12] tracking-[-0.01em] text-marfil"
              />
              <p data-reveal="text" className="mt-8 max-w-[44ch] text-[1rem] leading-[1.75] text-arena/85">
                Para jóvenes, personas adultas y familias que atraviesan decisiones sobre estudios, trabajo y trayectorias
                educativas.
              </p>
              <div data-reveal="text" className="mt-10 flex flex-wrap gap-3">
                <Button href={contactHref("orientacion")} variant="primary" ariaLabel={`Consultar por orientación vía ${contactChannelLabel}`}>
                  Consultar por orientación
                </Button>
                <Button href="/orientacion-vocacional-necochea" variant="outline-light" icon="right">
                  Orientación vocacional
                </Button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
