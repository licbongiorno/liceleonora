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

const geo = { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng };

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
        alternateName: ["Eleonora Pusineri", "Lic. Eleonora Pusineri Iglesias", "Psi. Eleonora Pusineri Iglesias"],
        honorificPrefix: "Lic.",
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
        worksFor: { "@id": ids.business },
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
        image: [`${site.url}${images.hero.src}`, `${site.url}${images.portrait.src}`],
        logo: `${site.url}/icons/icon-512.png`,
        slogan: "Un espacio para escuchar, comprender y acompañar.",
        geo,
        founder: { "@id": ids.person },
        employee: { "@id": ids.person },
        address,
        areaServed,
        knowsLanguage: "es",
        sameAs: [site.instagram.url],
        ...(hasWhatsApp ? { telephone: `+${site.whatsapp}` } : {}),
        ...(site.email ? { email: site.email } : {}),
        paymentAccepted: "Atención particular (sin obras sociales ni prepagas)",
        currenciesAccepted: "ARS",
        ...(hasWhatsApp
          ? {
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Consultas y turnos",
                telephone: `+${site.whatsapp}`,
                url: `https://wa.me/${site.whatsapp}`,
                availableLanguage: "es",
                areaServed: "AR",
              },
            }
          : {}),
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

/** WebPage de la home: vincula la página con la profesional y marca los fragmentos citables. */
export function homePageSchema() {
  return webPageSchema({
    path: "/",
    type: ["WebPage", "ProfilePage"],
    name: "Eleonora Pusineri Iglesias · Psicóloga y Psicopedagoga en Necochea",
    description:
      "Psicología clínica, terapia de pareja, orientación a familias y orientación vocacional en Necochea, presencial y online, con la Lic. Eleonora Pusineri Iglesias (MP 40295).",
    speakable: ["#hero-title", "#ficha-title", "#confianza-title"],
    image: images.hero.src,
  });
}

export function webPageSchema(opts: {
  path: string;
  name: string;
  description: string;
  type?: string | string[];
  speakable?: string[];
  image?: string;
}) {
  const url = `${site.url}${opts.path === "/" ? "/" : opts.path}`;
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "es-AR",
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.business },
    mainEntity: { "@id": ids.person },
    author: { "@id": ids.person },
    reviewedBy: { "@id": ids.person },
    lastReviewed: site.updated,
    dateModified: site.updated,
    ...(opts.image ? { primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}${opts.image}` } } : {}),
    ...(opts.speakable ? { speakable: { "@type": "SpeakableSpecification", cssSelector: opts.speakable } } : {}),
  };
}

export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
