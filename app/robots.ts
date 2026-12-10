import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Se permite el rastreo a buscadores y a los rastreadores de motores de IA
 * (GEO): el objetivo es que el sitio sea citado como fuente cuando alguien
 * pregunta por psicología u orientación vocacional en Necochea.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"],
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
