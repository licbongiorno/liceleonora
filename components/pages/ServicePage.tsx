import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SplitHeading from "@/components/ui/SplitHeading";
import Button from "@/components/ui/Button";
import { Branch } from "@/components/ui/Icons";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import MotionSystem from "@/components/site/MotionSystem";
import { images, servicePages, contactHref, type Area } from "@/lib/site";
import type { Faq as FaqItem } from "@/lib/content";
import { breadcrumbSchema, faqSchema, jsonLd, servicePageSchema, webPageSchema } from "@/lib/schema";

export type Block = {
  id: string;
  eyebrow?: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
  steps?: { title: string; text: string }[];
  link?: { href: string; label: string };
};

type Props = {
  path: string;
  breadcrumb: string;
  eyebrow: string;
  h1: string;
  tagline: string;
  lead: string;
  summary: string;
  area: Exclude<Area, "general">;
  ctaLabel: string;
  image?: "hero" | "portrait" | null;
  blocks: Block[];
  faqs: FaqItem[];
  schema: { name: string; serviceType: string; description: string };
};

export default function ServicePage(p: Props) {
  const img = p.image ? images[p.image] : null;
  const related = servicePages.filter((s) => s.href !== p.path);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(servicePageSchema({ path: p.path, ...p.schema }))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(p.faqs))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          webPageSchema({
            path: p.path,
            type: "MedicalWebPage",
            name: p.h1,
            description: p.schema.description,
            speakable: ["h1", "#resumen-title + p"],
            ...(img ? { image: img.src } : {}),
          }),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Inicio", path: "/" },
            { name: p.breadcrumb, path: p.path },
          ]),
        )}
      />

      {/* Portada */}
      <section className="relative overflow-hidden pb-20 pt-[calc(var(--header-h)+2rem)] md:pb-28 md:pt-[calc(var(--header-h)+3.5rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-24 size-[34rem] rounded-full bg-arena/70" />
        <div className="container-x relative">
          <nav aria-label="Migas de pan" className="mb-10 text-[0.85rem] text-tierra">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="link-underline hover:text-tinta">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-tinta">
                {p.breadcrumb}
              </li>
            </ol>
          </nav>

          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className={img ? "lg:col-span-7" : "lg:col-span-8"}>
              <h1>
                <span data-enter="fade" className="eyebrow mb-6 flex items-center gap-3 text-terracota-deep">
                  <span aria-hidden="true" className="h-px w-10 bg-terracota" />
                  {p.eyebrow}
                </span>{" "}
                <SplitHeading
                  as="span"
                  text={p.h1}
                  className="block font-serif text-display tracking-[-0.02em] text-tinta"
                  accent={p.h1.split(" ").slice(-1)}
                  enter
                />
              </h1>
              <p data-enter="text" style={{ "--d": "0.35s" } as CSSProperties} className="mt-8 max-w-[30ch] font-serif text-[clamp(1.35rem,1rem+1.2vw,2rem)] italic leading-snug text-tierra">
                {p.tagline}
              </p>
              <p data-enter="text" style={{ "--d": "0.45s" } as CSSProperties} className="mt-6 max-w-[56ch] text-[1.08rem] leading-[1.75] text-tierra">
                {p.lead}
              </p>
              <div data-enter="text" style={{ "--d": "0.55s" } as CSSProperties} className="mt-10 flex flex-wrap gap-3">
                <Button href={contactHref(p.area)} variant="dark">
                  {p.ctaLabel}
                </Button>
                <Button href="#contacto" variant="ghost" icon="right">
                  Usar el formulario
                </Button>
              </div>
            </div>

            {img ? (
              <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-5">
                <div aria-hidden="true" data-parallax="0.12" className="absolute -left-8 top-12 aspect-square w-[55%] rounded-full bg-terracota/80" />
                <figure data-enter="image" className="arch relative ml-auto w-[85%] overflow-hidden bg-arena">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    preload
                    sizes="(min-width: 1024px) 30vw, 85vw"
                    className="aspect-[4/5.2] h-auto w-full object-cover object-[50%_20%] [filter:sepia(.15)_contrast(1.02)]"
                  />
                </figure>
              </div>
            ) : (
              <div aria-hidden="true" className="relative hidden h-full min-h-[22rem] lg:col-span-4 lg:block">
                <div data-parallax="0.15" className="absolute right-0 top-0 size-64 rounded-full bg-salvia/70" />
                <div data-parallax="-0.1" className="absolute bottom-0 left-6 size-40 rounded-full bg-terracota/80" />
                <Branch draw className="absolute bottom-0 right-16 w-28 text-bosque" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* En resumen (respuesta directa, útil para buscadores e IA) */}
      <section aria-labelledby="resumen-title" className="pb-8">
        <div className="container-x">
          <div data-reveal="text" className="relative overflow-hidden rounded-[2rem] bg-bosque p-8 text-marfil md:p-12">
            <span aria-hidden="true" className="absolute -right-12 -top-12 size-44 rounded-full border border-arena/20" />
            <h2 id="resumen-title" className="eyebrow mb-5 text-salvia">
              En resumen
            </h2>
            <p className="max-w-[70ch] font-serif text-[clamp(1.15rem,1rem+0.6vw,1.5rem)] leading-[1.55] text-arena">{p.summary}</p>
          </div>
        </div>
      </section>

      {/* Contenido */}
      <div className="py-16 md:py-24">
        {p.blocks.map((b, i) => (
          <section key={b.id} id={b.id} aria-labelledby={`${b.id}-t`} className="container-x">
            <div className={`grid gap-8 border-t border-tierra/15 py-14 md:py-20 lg:grid-cols-12 ${i === 0 ? "border-t-0" : ""}`}>
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                  {b.eyebrow ? (
                    <p data-reveal="fade" className="eyebrow mb-5 text-terracota-deep">
                      {b.eyebrow}
                    </p>
                  ) : null}
                  <SplitHeading id={`${b.id}-t`} text={b.title} className="max-w-[18ch] font-serif text-[clamp(1.9rem,1.3rem+2vw,3rem)] leading-[1.1] text-tinta" />
                </div>
              </div>
              <div className="grid gap-6 text-[1.05rem] leading-[1.8] text-tierra lg:col-span-7">
                {b.paragraphs?.map((t, j) => (
                  <p key={j} data-reveal="text">
                    {t}
                  </p>
                ))}
                {b.list ? (
                  <ul data-reveal="stagger" className="grid gap-x-8 sm:grid-cols-2">
                    {b.list.map((t) => (
                      <li key={t} className="flex items-baseline gap-3 border-b border-tierra/12 py-3 text-tinta">
                        <span aria-hidden="true" className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-terracota" />
                        {t}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {b.steps ? (
                  <ol data-reveal="stagger" className="grid gap-4">
                    {b.steps.map((s, j) => (
                      <li key={s.title} className="flex gap-5 rounded-[1.5rem] bg-arena/55 p-6">
                        <span className="font-serif text-2xl italic leading-none text-terracota-deep">0{j + 1}</span>
                        <span>
                          <span className="block font-serif text-[1.3rem] leading-tight text-tinta">{s.title}</span>
                          <span className="mt-2 block text-[1rem] leading-[1.7] text-tierra">{s.text}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : null}
                {b.link ? (
                  <p data-reveal="text">
                    <Link href={b.link.href} className="group inline-flex items-center gap-2 font-medium text-tinta">
                      <span className="link-underline">{b.link.label}</span>
                      <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </p>
                ) : null}
              </div>
            </div>
          </section>
        ))}
      </div>

      <Faq items={p.faqs} />

      {/* Otras áreas */}
      <section aria-labelledby="otras-title" className="pb-16 md:pb-24">
        <div className="container-x">
          <h2 id="otras-title" data-reveal="fade" className="eyebrow mb-6 text-tierra">
            También te puede interesar
          </h2>
          <ul data-reveal="stagger" className="grid gap-4 md:grid-cols-3">
            {[{ href: "/", label: "Inicio: conocer el espacio", short: "Inicio" }, ...related].map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group flex items-center justify-between gap-4 rounded-[1.5rem] border border-tierra/15 p-6 transition-[background-color,translate] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:bg-arena"
                >
                  <span className="font-serif text-[1.25rem] leading-tight text-tinta">{r.label}</span>
                  <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-terracota-deep transition-transform duration-500 group-hover:rotate-45" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact defaultArea={p.area} />
      <MotionSystem />
    </>
  );
}
