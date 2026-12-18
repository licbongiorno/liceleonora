import Image from "next/image";
import SplitHeading from "@/components/ui/SplitHeading";
import { images, site } from "@/lib/site";
import { training } from "@/lib/content";

export default function About() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="relative py-24 md:py-36">
      {/* Línea curva que conecta con el hero */}
      <svg aria-hidden="true" data-draw-scrub viewBox="0 0 1440 220" fill="none" className="pointer-events-none absolute inset-x-0 top-0 h-28 w-full text-terracota/60 md:h-44" preserveAspectRatio="none">
        <path data-draw pathLength={1} d="M-20 40C300 200 620 10 900 90s420 110 560 30" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="relative mx-auto w-full max-w-[26rem] self-start lg:col-span-5 lg:max-w-none">
          <div aria-hidden="true" data-parallax="0.12" className="absolute -left-4 top-10 h-[86%] w-[88%] rounded-[2.5rem] bg-arena md:-left-8" />
          <figure data-reveal="image" className="relative ml-auto w-[88%] overflow-hidden rounded-[2.5rem] rounded-tl-[9rem] bg-tinta">
            <Image
              src={images.portrait.src}
              alt={images.portrait.alt}
              width={images.portrait.width}
              height={images.portrait.height}
              sizes="(min-width: 1024px) 36vw, 88vw"
              className="h-auto w-full [filter:sepia(.08)_contrast(1.02)]"
            />
          </figure>
          <p data-reveal="fade" className="relative mt-5 ml-auto w-[88%] text-[0.8rem] uppercase tracking-[0.18em] text-tierra">
            Lic. {site.name} · {site.matricula}
          </p>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <p data-reveal="fade" className="eyebrow mb-6 text-terracota-deep">
            Sobre mí
          </p>
          <SplitHeading
            id="sobre-mi-title"
            text="Cada historia merece un espacio de escucha."
            accent={["escucha"]}
            className="max-w-[16ch] font-serif text-title tracking-[-0.015em] text-tinta"
          />

          <div className="mt-10 grid gap-6 text-[1.05rem] leading-[1.75] text-tierra md:max-w-[60ch]">
            <p data-reveal="text">
              Soy <strong className="font-medium text-tinta">{site.name}</strong>, Licenciada en Psicología y Psicopedagoga. Atiendo en
              Necochea, en consultorio, y también de manera online.
            </p>
            <p data-reveal="text">
              Mi trayectoria institucional comenzó hace {site.yearsInstitutional} años, cuando empecé a trabajar como acompañante desde mi
              título de Psicopedagoga. Desde hace {site.yearsClinical} años ejerzo como psicóloga.
            </p>
            <p data-reveal="text">
              Ese recorrido me enseñó que cada persona llega con una historia singular, siempre atravesada por vínculos, instituciones y
              contextos. Por eso propongo un espacio cercano, cuidadoso y sin juicios, para poner en palabras lo que hoy pesa y pensar
              otras formas posibles de habitarlo.
            </p>
          </div>

          <dl data-reveal="stagger" className="mt-14 grid grid-cols-2 gap-6 border-y border-tierra/15 py-10 md:max-w-[38rem]">
            <div>
              <dt className="sr-only">Experiencia en psicología</dt>
              <dd className="font-serif text-[clamp(3.5rem,8vw,5.5rem)] leading-none text-terracota-deep">
                <span data-count={site.yearsClinical}>{site.yearsClinical}</span>
                <span className="ml-1 align-top text-2xl">años</span>
              </dd>
              <dd className="mt-3 max-w-[18ch] text-[0.95rem] text-tierra">de experiencia en Psicología</dd>
            </div>
            <div>
              <dt className="sr-only">Trayectoria institucional</dt>
              <dd className="font-serif text-[clamp(3.5rem,8vw,5.5rem)] leading-none text-bosque">
                <span data-count={site.yearsInstitutional}>{site.yearsInstitutional}</span>
                <span className="ml-1 align-top text-2xl">años</span>
              </dd>
              <dd className="mt-3 max-w-[20ch] text-[0.95rem] text-tierra">de trayectoria institucional</dd>
            </div>
          </dl>

          <div className="mt-12">
            <h3 data-reveal="fade" className="eyebrow mb-6 text-tierra">
              Formación y experiencia
            </h3>
            <ul data-reveal="stagger" className="divide-y divide-tierra/15 border-t border-tierra/15">
              {training.map((t, i) => (
                <li key={t} className="group flex items-baseline gap-5 py-4 transition-colors duration-500 hover:text-tinta">
                  <span className="w-6 shrink-0 font-serif text-sm italic text-terracota-deep">0{i + 1}</span>
                  <span className="text-[1rem] text-tierra transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5 group-hover:text-tinta">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
