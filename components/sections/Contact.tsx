import { ArrowUpRight, MapPin, Video } from "lucide-react";
import SplitHeading from "@/components/ui/SplitHeading";
import ContactForm from "./ContactForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { contactHref, contactChannelLabel, hasWhatsApp, site, type Area } from "@/lib/site";

function AreaLink({ area, title, text }: { area: Exclude<Area, "general">; title: string; text: string }) {
  return (
    <a
      href={contactHref(area)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between gap-6 rounded-[1.5rem] border border-tierra/20 bg-marfil/50 p-6 transition-[background-color,border-color,translate] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-transparent hover:bg-marfil"
    >
      <span>
        <span className="eyebrow block text-terracota-deep">{contactChannelLabel}</span>
        <span className="mt-2 block font-serif text-[1.5rem] leading-tight text-tinta">{title}</span>
        <span className="mt-1 block text-[0.92rem] text-tierra">{text}</span>
      </span>
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-bosque text-marfil transition-[background-color,color,rotate] duration-500 group-hover:rotate-45 group-hover:bg-terracota group-hover:text-tinta">
        {hasWhatsApp ? <WhatsAppIcon size={20} /> : <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />}
      </span>
    </a>
  );
}

export default function Contact({ defaultArea = "psicologia" }: { defaultArea?: Exclude<Area, "general"> }) {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="relative overflow-hidden bg-arena py-24 md:py-36">
      <svg aria-hidden="true" viewBox="0 0 1440 100" preserveAspectRatio="none" className="absolute inset-x-0 -top-px h-12 w-full text-marfil md:h-20">
        <path d="M0 0h1440v30c-240 60-500 60-760 20S220 10 0 70V0Z" fill="currentColor" />
      </svg>
      <div aria-hidden="true" data-parallax="0.18" className="pointer-events-none absolute -left-32 bottom-10 size-[24rem] rounded-full bg-naranja/25" />

      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p data-reveal="fade" className="eyebrow mb-6 text-terracota-deep">
            Contacto
          </p>
          <SplitHeading
            id="contacto-title"
            text="Escribime para coordinar una primera entrevista."
            accent={["primera", "entrevista"]}
            className="max-w-[16ch] font-serif text-title tracking-[-0.015em] text-tinta"
          />
          <p data-reveal="text" className="mt-8 max-w-[42ch] text-[1.05rem] leading-[1.75] text-tierra">
            Contame brevemente qué te trae y si tu consulta es de psicología u orientación. La atención es particular y la
            disponibilidad de turnos es limitada.
          </p>

          <div data-reveal="stagger" className="mt-10 grid gap-3">
            <AreaLink area="psicologia" title="Consulta de Psicología" text="Psicoterapia individual, pareja, familias" />
            <AreaLink area="orientacion" title="Consulta de Orientación" text="Vocacional, reorientación, familias" />
          </div>

          <ul data-reveal="text" className="mt-10 grid gap-4 text-[0.95rem] text-tierra">
            {hasWhatsApp ? (
              <li>
                <a href={contactHref("general")} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 text-tinta">
                  <span className="grid size-10 place-items-center rounded-full border border-tierra/25 transition-colors duration-500 group-hover:border-terracota group-hover:bg-terracota">
                    <WhatsAppIcon size={17} />
                  </span>
                  <span className="link-underline">{site.whatsappDisplay}</span>
                </a>
              </li>
            ) : null}
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 text-tinta">
                <span className="grid size-10 place-items-center rounded-full border border-tierra/25 transition-colors duration-500 group-hover:border-terracota group-hover:bg-terracota">
                  <InstagramIcon size={17} />
                </span>
                <span className="link-underline">@{site.instagram.handle}</span>
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full border border-tierra/25">
                <MapPin size={17} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span>
                {site.locality}, {site.regionFull} · {site.zone}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full border border-tierra/25">
                <Video size={17} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span>Atención online para otras localidades</span>
            </li>
          </ul>
        </div>

        <div data-reveal="text" data-delay="0.1" className="lg:col-span-7 lg:pl-6">
          <ContactForm defaultArea={defaultArea} />
        </div>
      </div>
    </section>
  );
}
