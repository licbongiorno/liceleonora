import { site, hasWhatsApp } from "@/lib/site";
import { psychology, orientation, faqs } from "@/lib/content";

/**
 * /llms.txt — resumen estructurado para motores de búsqueda generativos (GEO).
 * Formato propuesto en https://llmstxt.org
 */
export function GET() {
  const body = `# ${site.name} · Psicología y Orientación en Necochea

> ${site.name} es Licenciada en Psicología (${site.matricula}, provincia de Buenos Aires) y Psicopedagoga. Atiende en Necochea (${site.zone}), provincia de Buenos Aires, Argentina, de forma presencial, y online para otras localidades. Tiene ${site.yearsClinical} años de experiencia en Psicología y ${site.yearsInstitutional} años de trayectoria institucional. Enfoque: psicoanálisis en clave social y con perspectiva de derechos.

## Datos clave
- Profesiones: Licenciada en Psicología; Psicopedagoga
- Matrícula: Psicología ${site.matricula} (Provincia de Buenos Aires)
- Ubicación: ${site.locality}, ${site.regionFull}, ${site.country} (también Quequén). Atención online para otras localidades.
- Cobertura: atención particular. No trabaja con obras sociales ni prepagas.
- Disponibilidad: limitada; las consultas se coordinan de forma personal.
- Instagram: ${site.instagram.url}
${hasWhatsApp ? `- WhatsApp: ${site.whatsappDisplay} (https://wa.me/${site.whatsapp})\n` : ""}
## Psicología clínica
- Población: ${psychology.population.join(", ")}
- Servicios: ${psychology.services.map((s) => s.name).join(", ")}
- Motivos de consulta: ${psychology.topics.join(", ")}
- Página: ${site.url}/psicologia-necochea

## Psicopedagogía y orientación
- Servicios: ${orientation.services.map((s) => s.name).join(", ")}
- La orientación vocacional es un proceso de encuentros (intereses, deseos, posibilidades, expectativas, proyecto de vida); no se reduce a un test.
- No realiza evaluaciones diagnósticas ni tratamientos de dificultades de aprendizaje.
- Orientación vocacional: ${site.url}/orientacion-vocacional-necochea
- Orientación a familias y decisiones educativas: ${site.url}/psicopedagoga-necochea

## Formación y experiencia
- Infancias y adolescencias
- Orientación a familias
- Educación Sexual Integral (ESI)
- Sistema de Promoción y Protección Integral de los Derechos de Niñas, Niños y Adolescentes
- Cursos y formación de posgrado en estas áreas

## Preguntas frecuentes
${Object.values(faqs)
  .map((f) => `- ${f.q} ${f.a}`)
  .join("\n")}

## Páginas
- [Inicio](${site.url}/)
- [Psicología clínica en Necochea](${site.url}/psicologia-necochea)
- [Orientación vocacional en Necochea](${site.url}/orientacion-vocacional-necochea)
- [Psicopedagogía y orientación a familias](${site.url}/psicopedagoga-necochea)
- [Aviso de privacidad](${site.url}/privacidad)

## Opcional
- [Contenido completo en texto plano](${site.url}/llms-full.txt): servicios, proceso de orientación vocacional, enfoque y todas las preguntas frecuentes.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
