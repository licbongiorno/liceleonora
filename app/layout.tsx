import type { Metadata, Viewport } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { jsonLd, siteGraph } from "@/lib/schema";
import { ogImage } from "@/lib/seo";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SmoothScroll from "@/components/site/SmoothScroll";
import ScrollProgress from "@/components/site/ScrollProgress";
import Cursor from "@/components/site/Cursor";
import ContactFloat from "@/components/site/ContactFloat";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Eleonora Pusineri Iglesias, Licenciada en Psicología (MP 40295) y Psicopedagoga en Necochea. Psicoterapia, terapia de pareja, orientación a familias y orientación vocacional. Presencial y online.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Psicóloga en Necochea · Eleonora Pusineri Iglesias | Psicología y Orientación",
    template: "%s | Eleonora Pusineri Iglesias",
  },
  description,
  applicationName: site.brand,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "psicóloga en Necochea",
    "psicóloga clínica Necochea",
    "psicoterapia Necochea",
    "terapia de pareja Necochea",
    "psicóloga online Argentina",
    "psicopedagoga Necochea",
    "orientación vocacional Necochea",
    "reorientación vocacional",
    "orientación familiar",
    "psicóloga Quequén",
  ],
  alternates: {
    canonical: "/",
    types: { "text/plain": [{ url: "/llms.txt", title: "Resumen para asistentes de IA (llms.txt)" }] },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: site.brand,
    title: "Eleonora Pusineri Iglesias · Psicóloga y Psicopedagoga en Necochea",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Eleonora Pusineri Iglesias · Psicóloga en Necochea",
    description,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  category: "health",
  other: {
    "geo.region": site.regionCode,
    "geo.placename": `${site.locality}, ${site.regionFull}`,
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#f7f3ed",
  width: "device-width",
  initialScale: 1,
};

/**
 * Corre antes del primer pintado:
 *  - marca `.js` para que los estados iniciales de animación apliquen sin parpadeo;
 *  - decide si la intro se muestra (solo en la home, una vez por sesión, sin
 *    movimiento reducido y sin ancla en la URL);
 *  - red de seguridad: si el sistema de animación no arranca en 4 s, muestra todo.
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(r||sessionStorage.getItem('ep-intro')||location.pathname!=='/'||location.hash){d.setAttribute('data-intro','done')}}catch(e){d.setAttribute('data-intro','done')}setTimeout(function(){if(!d.classList.contains('anim-ready')){d.classList.remove('js');d.setAttribute('data-intro','done')}},4000)})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${lora.variable} ${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{".intro{display:none!important}"}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteGraph())} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#contenido"
          className="sr-only-focusable fixed left-4 top-4 z-[120] rounded-full bg-bosque px-5 py-3 text-sm text-marfil"
        >
          Saltar al contenido
        </a>
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <ContactFloat />
        <Cursor />
      </body>
    </html>
  );
}
