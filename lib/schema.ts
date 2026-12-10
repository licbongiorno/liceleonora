import { site, hasWhatsApp, images } from "./site";
import type { Faq } from "./content";

export const ids = {
  website: `${site.url}/#website`,
  person: `${site.url}/#eleonora`,
  business: `${site.url}/#consultorio`,
};

const address = {
  "@type": "PostalAddress",
  addressLocality: site.locality,
  addressRegion: site.regionFull,
  postalCode: site.postalCode,
  addressCountry: site.countryCode,
};

const areaServed = [
  { "@type": "City", name: "Necochea", containedInPlace: { "@type": "State", name: site.regionFull } },
  { "@type": "City", name: "Quequén", containedInPlace: { "@type": "State", name: site.regionFull } },
  { "@type": "Country", name: "Argentina" },
];

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: site.url,
        name: site.brand,
        inLanguage: "es-AR",
        publisher: { "@id": ids.person },
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: site.name,
        givenName: "Eleonora",
        familyName: "Pusineri Iglesias",
        jobTitle: ["Licenciada en Psicología", "Psicopedagoga"],
        description:
          "Licenciada en Psicología y Psicopedagoga en Necochea. Psicoterapia para adultos jóvenes, adultos y adultos mayores, terapia de pareja, orientación a familias y orientación vocacional, con enfoque psicoanalítico en clave social y perspectiva de derechos.",
        image: `${site.url}${images.portrait.src}`,
        url: site.url,
        sameAs: [site.instagram.url],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "Matrícula profesional",
            name: `Psicología — ${site.matricula}, Provincia de Buenos Aires`,
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "Licenciatura en Psicología",
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "Psicopedagogía",
          },
        ],
        hasOccupation: [
          {
            "@type": "Occupation",
            name: "Psicóloga clínica",
            occupationLocation: { "@type": "City", name: "Necochea" },
            experienceRequirements: `${site.yearsClinical} años de experiencia en psicología`,
          },
          {
            "@type": "Occupation",
            name: "Psicopedagoga",
            occupationLocation: { "@type": "City", name: "Necochea" },
          },
        ],
        knowsAbout: [
          "Psicoterapia",
          "Psicoanálisis",
          "Terapia de pareja",
          "Orientación a familias",
          "Orientación vocacional",
          "Reorientación vocacional",
          "Infancias y adolescencias",
          "Educación Sexual Integral",
          "Sistema de Promoción y Protección Integral de los Derechos de Niñas, Niños y Adolescentes",
          "Ansiedad",
          "Duelo",
          "Crisis vitales",
        ],
        knowsLanguage: "es",
        workLocation: { "@id": ids.business },
        address,
      },
      {
        "@type": ["ProfessionalService", "MedicalBusiness"],
        "@id": ids.business,
        name: site.brand,
        description:
          "Consultorio de psicología y orientación en Necochea (zona centro y playa) con atención presencial y online. Psicoterapia individual, terapia de pareja, orientación a familias y orientación vocacional. Atención particular, sin obras sociales ni prepagas.",
        url: site.url,
        image: `${site.url}${images.hero.src}`,
        logo: `${site.url}/icon.svg`,
        founder: { "@id": ids.person },
        employee: { "@id": ids.person },
        address,
        areaServed,
        knowsLanguage: "es",
        sameAs: [site.instagram.url],
        ...(hasWhatsApp ? { telephone: `+${site.whatsapp}` } : {}),
        ...(site.email ? { email: site.email } : {}),
        paymentAccepted: "Atención particular (sin obras sociales ni prepagas)",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios",
          itemListElement: [
            serviceOffer("Psicoterapia individual", "Psicología clínica para adultos jóvenes, adultos y adultos mayores."),
            serviceOffer("Terapia de pareja", "Espacio terapéutico para parejas, presencial u online."),
            serviceOffer("Orientación a familias", "Acompañamiento a madres, padres y referentes."),
            serviceOffer("Orientación vocacional", "Proceso de orientación para elegir estudios o trabajo."),
            serviceOffer("Reorientación vocacional", "Acompañamiento para revisar y redefinir una elección."),
            serviceOffer("Orientación educativa", "Acompañamiento en decisiones educativas y trayectorias formativas."),
          ],
        },
      },
    ],
  };
}

function serviceOffer(name: string, description: string) {
  return {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name,
      description,
      provider: { "@id": ids.person },
      areaServed,
    },
  };
}

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function servicePageSchema(opts: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${opts.path}#servicio`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: `${site.url}${opts.path}`,
    provider: { "@id": ids.person },
    areaServed,
    availableChannel: [
      {
        "@type": "ServiceChannel",
        name: "Consultorio presencial",
        serviceLocation: { "@type": "Place", name: `Consultorio en ${site.locality}`, address },
      },
      { "@type": "ServiceChannel", name: "Atención online por videollamada" },
    ],
  };
}

export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
