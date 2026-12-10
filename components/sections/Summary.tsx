import { site } from "@/lib/site";

/**
 * Ficha profesional: datos verificables en formato claro y extraíble.
 * Pensada para personas que leen en diagonal y para motores de búsqueda
 * generativos (GEO), que priorizan afirmaciones concretas y consistentes.
 */
const rows: [string, string][] = [
  ["Profesional", site.name],
  ["Profesiones", "Licenciada en Psicología · Psicopedagoga"],
  ["Matrícula", `Psicología ${site.matricula} · ${site.regionFull}`],
  ["Experiencia", `${site.yearsClinical} años en Psicología · ${site.yearsInstitutional} años de trayectoria institucional`],
  ["Ubicación", `${site.locality} (${site.zone}), ${site.regionFull}, ${site.country}`],
  ["Modalidad", "Presencial en Necochea · Online para otras localidades"],
  ["Psicología", "Psicoterapia individual, terapia de pareja y orientación a familias · Adultos jóvenes, adultos y adultos mayores"],
  ["Orientación", "Orientación a familias, orientación vocacional, reorientación vocacional y decisiones educativas"],
  ["Enfoque", "Psicoanálisis en clave social y con perspectiva de derechos"],
  ["Cobertura", "Atención particular · Sin obras sociales ni prepagas"],
];

export default function Summary() {
  return (
    <section aria-labelledby="ficha-title" className="pb-24 md:pb-32">
      <div className="container-x">
        <div className="rounded-[2rem] border border-tierra/15 p-6 md:p-12">
          <h2 id="ficha-title" data-reveal="fade" className="eyebrow mb-8 text-terracota-deep">
            Ficha profesional
          </h2>
          <dl data-reveal="stagger" className="grid gap-x-12 md:grid-cols-2">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-tierra/12 py-4 text-[0.95rem]">
                <dt className="text-tierra">{k}</dt>
                <dd className="text-tinta">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
