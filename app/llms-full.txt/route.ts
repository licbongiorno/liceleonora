import { site, hasWhatsApp } from "@/lib/site";
import { psychology, orientation, vocationalSteps, approachPillars, training, faqs } from "@/lib/content";

/**
 * /llms-full.txt — versión extendida de /llms.txt con todo el contenido
 * profesional en texto plano, para que los asistentes de IA (GEO) puedan
 * citar respuestas completas y coherentes con el sitio.
 */
export function GET() {
  const body = `# ${site.name} · Psicología y Orientación en Necochea (versión completa)

> ${site.name} es Licenciada en Psicología (${site.matriculaFull}) y Psicopedagoga. Atiende en ${site.locality} (${site.zone}), ${site.regionFull}, ${site.country}, de forma presencial, y online para personas de otras localidades. ${site.yearsClinical} años de experiencia en Psicología y ${site.yearsInstitutional} años de trayectoria institucional.

Última revisión de contenidos: ${site.updated}
Sitio: ${site.url}

## Ficha profesional
- Nombre: ${site.name}
- Profesiones: Licenciada en Psicología; Psicopedagoga
- Matrícula: ${site.matriculaFull}
- Ubicación: ${site.locality}, ${site.regionFull}, ${site.country}. Zona: ${site.zone}. Cercano a Quequén. La dirección exacta se comparte al coordinar el turno.
- Modalidad: presencial en Necochea y online por videollamada
- Cobertura: atención particular, sin obras sociales ni prepagas. Los honorarios se informan al coordinar la primera entrevista.
- Enfoque: psicoanálisis en clave social y con perspectiva de derechos
- Contacto: ${hasWhatsApp ? `WhatsApp ${site.whatsappDisplay} (https://wa.me/${site.whatsapp}); ` : ""}Instagram ${site.instagram.url}; formulario en ${site.url}/#contacto
- No es un servicio de urgencias: ante una situación de riesgo, llamar al 911 o acudir a la guardia del hospital más cercano.

## Psicología clínica
${psychology.title}
Población: ${psychology.population.join(", ")}.

${psychology.services.map((s) => `### ${s.name}\n${s.text}`).join("\n\n")}

Motivos de consulta frecuentes: ${psychology.topics.join(", ")}.
Más información: ${site.url}/psicologia-necochea

## Psicopedagogía y orientación
${orientation.title}

${orientation.services.map((s) => `### ${s.name}\n${s.text}`).join("\n\n")}

Aclaración: no realiza evaluaciones diagnósticas ni tratamientos de dificultades de aprendizaje.

## El proceso de orientación vocacional
La orientación vocacional no se reduce a un test: es un proceso de encuentros.
${vocationalSteps.map((s, i) => `${i + 1}. ${s.title} — ${s.lead} ${s.text}`).join("\n")}
Más información: ${site.url}/orientacion-vocacional-necochea

## Enfoque de trabajo
${approachPillars.map((p) => `- ${p.title}: ${p.text}`).join("\n")}

## Formación y experiencia
${training.map((t) => `- ${t}`).join("\n")}

## Cómo pedir una primera consulta
1. Escribir por ${hasWhatsApp ? "WhatsApp, " : ""}Instagram o el formulario del sitio, indicando si la consulta es de psicología u orientación.
2. Eleonora responde de forma personal para coordinar día, horario y modalidad (presencial u online).
3. En la primera entrevista se informan honorarios, frecuencia posible y modalidad.

## Preguntas frecuentes
${Object.values(faqs)
  .map((f) => `### ${f.q}\n${f.a}`)
  .join("\n\n")}

## Páginas
- [Inicio](${site.url}/)
- [Psicología clínica en Necochea](${site.url}/psicologia-necochea)
- [Orientación vocacional en Necochea](${site.url}/orientacion-vocacional-necochea)
- [Psicopedagogía y orientación a familias](${site.url}/psicopedagoga-necochea)
- [Resumen breve (llms.txt)](${site.url}/llms.txt)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
