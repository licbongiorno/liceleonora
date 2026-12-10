import type { Metadata } from "next";
import { site } from "@/lib/site";

/** Imagen social compartida (app/opengraph-image.jpg, 1200×630). */
export const ogImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Eleonora Pusineri Iglesias, Licenciada en Psicología y Psicopedagoga en Necochea",
};

/**
 * Metadatos completos de una página interna. Next reemplaza (no fusiona) el
 * objeto openGraph del layout, así que cada página declara imagen y Twitter.
 */
export function pageMeta({
  path,
  title,
  socialTitle,
  description,
}: {
  path: string;
  title: string;
  socialTitle: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_AR",
      siteName: site.brand,
      url: path,
      title: socialTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
  };
}
