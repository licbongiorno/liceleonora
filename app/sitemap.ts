import type { MetadataRoute } from "next";
import { site, images } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${site.updated}T00:00:00Z`);
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1, images: [`${site.url}${images.hero.src}`, `${site.url}${images.portrait.src}`] },
    { url: `${site.url}/psicologia-necochea`, lastModified, changeFrequency: "monthly", priority: 0.9, images: [`${site.url}${images.portrait.src}`] },
    { url: `${site.url}/orientacion-vocacional-necochea`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/psicopedagoga-necochea`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/privacidad`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
