import Link from "next/link";
import { site, nav, servicePages, contactHref, contactChannelLabel, hasWhatsApp } from "@/lib/site";
import { InstagramIcon } from "@/components/ui/Icons";

export default function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-bosque-deep text-arena">
      {/* Borde orgánico superior */}
      <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 -top-px h-10 w-full text-arena md:h-16">
        <path d="M0 0h1440v20c-180 40-420 58-720 40S180 18 0 48V0Z" fill="currentColor" />
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-24 size-[34rem] rounded-full border border-arena/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-44 size-[22rem] rounded-full border border-arena/10" />

      <div className="container-x relative pb-10 pt-20 md:pt-36">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-12 lg:col-span-4">
            <p className="font-serif text-4xl leading-[1.05] text-marfil md:text-5xl">
              Eleonora
              <br />
              <span className="italic text-naranja">Pusineri Iglesias</span>
            </p>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-arena/85">
              {site.professions.join(" · ")}
              <br />
              Psicología: {site.matricula} · {site.regionFull}
            </p>
            <p className="mt-4 text-[0.95rem] text-arena/85">
              {site.locality}, {site.zone} · Atención presencial y online
            </p>
          </div>

          <nav aria-label="Secciones" className="md:col-span-4 lg:col-span-2">
            <p className="eyebrow mb-5 text-salvia">Secciones</p>
            <ul className="space-y-1 text-[0.95rem] md:space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-underline inline-block py-1.5 text-arena/90 hover:text-marfil md:py-0">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Servicios" className="md:col-span-4 lg:col-span-3">
            <p className="eyebrow mb-5 text-salvia">Servicios</p>
            <ul className="space-y-1 text-[0.95rem] md:space-y-2.5">
              {servicePages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="link-underline inline-block py-1.5 text-arena/90 hover:text-marfil md:py-0">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4 lg:col-span-3">
            <p className="eyebrow mb-5 text-salvia">Contacto</p>
            <ul className="space-y-1 text-[0.95rem] md:space-y-3">
              <li>
                <a href={contactHref("general")} target="_blank" rel="noopener noreferrer" className="link-underline inline-block py-1.5 text-arena/90 hover:text-marfil md:py-0">
                  {hasWhatsApp ? `WhatsApp ${site.whatsappDisplay}` : contactChannelLabel}
                </a>
              </li>
              <li>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-arena/90 hover:text-marfil md:min-h-0">
                  <InstagramIcon size={16} />
                  <span className="link-underline break-all">@{site.instagram.handle}</span>
                </a>
              </li>
              {site.email ? (
                <li>
                  <a href={`mailto:${site.email}`} className="link-underline inline-block py-1.5 text-arena/90 hover:text-marfil md:py-0">
                    {site.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t md:mt-20 border-arena/15 pt-8 text-[0.8rem] leading-relaxed text-arena/70 md:grid-cols-12">
          <p className="md:col-span-7">
            <strong className="font-medium text-arena/90">Información profesional.</strong> La información de este sitio es de carácter
            orientativo y no reemplaza una consulta profesional. Este no es un servicio de urgencias: ante una situación de riesgo,
            comunicate con el 911 o acercate a la guardia del hospital más cercano.
          </p>
          <div className="flex flex-wrap items-start gap-x-6 gap-y-2 md:col-span-5 md:justify-end">
            <Link href="/privacidad" className="link-underline inline-block py-2 hover:text-marfil md:py-0">
              Aviso de privacidad
            </Link>
            <span>© {site.updated.slice(0, 4)} {site.name}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
