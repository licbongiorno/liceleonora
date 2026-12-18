/**
 * Configuración central del sitio.
 *
 * Los datos que todavía no están confirmados (dominio, WhatsApp, email) se
 * leen de variables de entorno. Ver `.env.example`. Mientras no estén
 * configurados, el sitio funciona igual: los botones de contacto derivan a
 * Instagram y el formulario ofrece enviar la consulta por ese canal.
 */

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.eleonorapusineri.com.ar"; // PENDIENTE: dominio definitivo

export const site = {
  url: rawUrl.replace(/\/$/, ""),
  name: "Eleonora Pusineri Iglesias",
  shortName: "Eleonora Pusineri",
  brand: "Eleonora Pusineri Iglesias · Psicología y Orientación",
  professions: ["Licenciada en Psicología", "Psicopedagoga"] as const,
  matricula: "MP 40295",
  matriculaFull: "Matrícula Provincial 40295 (Psicología) · Provincia de Buenos Aires",
  yearsClinical: 12,
  yearsInstitutional: 15,
  locality: "Necochea",
  zone: "zona centro y playa",
  region: "Buenos Aires",
  regionFull: "Provincia de Buenos Aires",
  country: "Argentina",
  countryCode: "AR",
  postalCode: "7630",
  /** Coordenadas del centro de Necochea (nivel ciudad: la dirección exacta no se publica). */
  geo: { lat: -38.5545, lng: -58.7396 },
  regionCode: "AR-B",
  instagram: {
    handle: "psi.eleonorapusineriiglesias",
    url: "https://www.instagram.com/psi.eleonorapusineriiglesias/",
    dm: "https://ig.me/m/psi.eleonorapusineriiglesias",
  },
  /** Solo dígitos, formato internacional sin "+". +54 9 2262 54-4586 */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5492262544586").replace(/\D/g, ""),
  /** Formato legible del WhatsApp (se muestra en contacto y footer). */
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+54 9 2262 54-4586",
  /** PENDIENTE: email público de contacto (opcional). */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  /** Fecha de última revisión de contenidos (para sitemap y schema). */
  updated: "2026-12-18",
} as const;

export const hasWhatsApp = site.whatsapp.length >= 10;

export type Area = "psicologia" | "orientacion" | "general";

export const prefilledMessages: Record<Area, string> = {
  psicologia:
    "Hola Eleonora, te escribo desde tu web. Me gustaría consultar por un espacio de psicología.",
  orientacion:
    "Hola Eleonora, te escribo desde tu web. Me gustaría consultar por orientación (vocacional / familiar).",
  general: "Hola Eleonora, te escribo desde tu web. Me gustaría hacerte una consulta.",
};

/** Enlace de contacto directo. Usa WhatsApp si está configurado; si no, Instagram. */
export function contactHref(area: Area = "general", text?: string) {
  const message = text ?? prefilledMessages[area];
  if (hasWhatsApp) {
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
  }
  return site.instagram.dm;
}

export const contactChannelLabel = hasWhatsApp ? "WhatsApp" : "Instagram";

export const nav = [
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#orientacion-vocacional", label: "Orientación vocacional" },
  { href: "/#enfoque", label: "Enfoque" },
  { href: "/#modalidad", label: "Modalidad" },
] as const;

export const servicePages = [
  {
    href: "/psicologia-necochea",
    label: "Psicología clínica en Necochea",
    short: "Psicología",
  },
  {
    href: "/orientacion-vocacional-necochea",
    label: "Orientación vocacional en Necochea",
    short: "Orientación vocacional",
  },
  {
    href: "/psicopedagoga-necochea",
    label: "Psicopedagogía y orientación a familias",
    short: "Orientación a familias",
  },
] as const;

export const images = {
  hero: {
    src: "/images/eleonora-pusineri-consultorio-necochea.webp",
    width: 550,
    height: 698,
    alt: "Eleonora Pusineri Iglesias, psicóloga y psicopedagoga en Necochea, sentada en su consultorio junto a una biblioteca",
  },
  portrait: {
    src: "/images/eleonora-pusineri-retrato-color.webp",
    width: 564,
    height: 720,
    alt: "Retrato de Eleonora Pusineri Iglesias, Licenciada en Psicología, sonriendo con la mano apoyada en la mejilla",
  },
} as const;
