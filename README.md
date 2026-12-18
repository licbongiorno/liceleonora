# Eleonora Pusineri Iglesias · Psicología y Orientación

Sitio web profesional (Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Motion · Lenis).

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # completar los datos pendientes
npm run dev                  # http://localhost:3000
npm run build && npm start   # producción
```

## Datos pendientes (configurables, sin tocar código)

| Variable | Para qué |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Dominio definitivo: canonical, sitemap, Open Graph, schema, llms.txt |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp de todos los botones y del botón flotante. Por defecto +54 9 2262 54-4586 |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email público opcional (footer y schema) |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Envío del formulario por email (Resend). Sin ellas, el formulario arma el mensaje y ofrece enviarlo por WhatsApp/Instagram |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Verificación de Search Console |

No se publican dirección exacta ni honorarios: la dirección se comparte al coordinar.

## Estructura

- `lib/site.ts` — datos profesionales, enlaces y configuración.
- `lib/content.ts` — textos de servicios, preguntas frecuentes, formación.
- `lib/schema.ts` — datos estructurados (Person, ProfessionalService, Service, WebPage/ProfilePage/MedicalWebPage con speakable, FAQPage, BreadcrumbList).
- `app/llms.txt`, `app/llms-full.txt` — resúmenes en texto plano para asistentes de IA (GEO).
- `components/intro/Intro.tsx` — experiencia de entrada (una vez por sesión, solo en la home).
- `components/site/MotionSystem.tsx` — lenguaje de movimiento declarado con `data-reveal`, `data-parallax`, `data-draw`, `data-count`, `data-magnetic` (botones) y `data-tilt` (tarjetas).
- `components/sections/*` — secciones de la home (incluye `Marquee`, cinta de servicios que reacciona al scroll, y `Trust`, señales de confianza y cómo empezar).
- `components/pages/ServicePage.tsx` — plantilla de las páginas de servicio.

## Páginas

- `/` — Home
- `/psicologia-necochea` — Psicología clínica
- `/orientacion-vocacional-necochea` — Orientación y reorientación vocacional
- `/psicopedagoga-necochea` — Psicopedagogía y orientación a familias
- `/privacidad` — Aviso de privacidad (Ley 25.326)
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/manifest.webmanifest`

## Accesibilidad y movimiento

- `prefers-reduced-motion`: sin intro, sin parallax ni revelados; todo el contenido visible.
- Lenis y cursor personalizado solo en escritorio con puntero fino.
- Sin JavaScript o si la animación falla, el contenido se muestra igual (red de seguridad de 4 s).

## Imagen Open Graph

`app/opengraph-image.jpg` es estática (1200×630). Si cambia la foto o el texto, reemplazar ese archivo.
