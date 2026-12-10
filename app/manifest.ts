import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.brand,
    short_name: site.shortName,
    description: "Psicología y orientación en Necochea. Atención presencial y online.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f3ed",
    theme_color: "#475747",
    lang: "es-AR",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
