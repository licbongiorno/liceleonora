import type { Metadata } from "next";
import ServicePage from "@/components/pages/ServicePage";
import { faqs, orientation } from "@/lib/content";
import { site } from "@/lib/site";

const path = "/psicopedagoga-necochea";
const description =
  "Psicopedagoga en Necochea: orientación a familias, orientación vocacional y acompañamiento en decisiones educativas y trayectorias formativas. Presencial y online. Eleonora Pusineri Iglesias.";

export const metadata: Metadata = {
  title: "Psicopedagoga en Necochea · Orientación a familias y educativa",
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title: "Psicopedagoga en Necochea · Eleonora Pusineri Iglesias", description },
};

export default function Page() {
  return (
    <ServicePage
      path={path}
      breadcrumb="Psicopedagogía y orientación"
      eyebrow="Psicopedagoga en Necochea"
      h1="Psicopedagogía y orientación a familias"
      tagline={orientation.title}
      lead="Orientación a familias, orientación y reorientación vocacional, y acompañamiento en decisiones educativas. En Necochea y online."
      summary={`${site.name} es Psicopedagoga y Licenciada en Psicología, con ${site.yearsInstitutional} años de trayectoria institucional y formación en infancias y adolescencias, orientación a familias, Educación Sexual Integral y el Sistema de Promoción y Protección Integral de Derechos. En el área de psicopedagogía trabaja en orientación: a familias, vocacional y en decisiones educativas. No realiza evaluaciones diagnósticas ni tratamientos de dificultades de aprendizaje.`}
      area="orientacion"
      ctaLabel="Consultar por orientación"
      image={null}
      schema={{
        name: "Psicopedagogía y orientación a familias en Necochea",
        serviceType: "Orientación familiar y educativa",
        description,
      }}
      blocks={[
        {
          id: "familias",
          eyebrow: "Orientación a familias",
          title: "Un espacio para las preguntas de quienes crían.",
          paragraphs: [
            "La crianza, la escolaridad y los cambios de cada etapa traen preguntas que no siempre tienen respuestas rápidas. La orientación a familias ofrece un espacio para madres, padres y referentes, para comprender lo que está pasando y pensar modos posibles de acompañar.",
            "El trabajo parte de una mirada atenta a la singularidad de cada niña, niño o adolescente y a sus derechos, sin recetas universales.",
          ],
        },
        {
          id: "decisiones-educativas",
          eyebrow: "Decisiones educativas",
          title: "Acompañar trayectorias formativas.",
          paragraphs: [
            "Cambios de escuela, elección de modalidades u orientaciones, continuidad de estudios, nuevas instituciones. Son decisiones que impactan en la vida cotidiana y en el futuro, y que pueden pensarse con información y acompañamiento.",
          ],
        },
        {
          id: "vocacional",
          eyebrow: "Orientación vocacional",
          title: "Elegir qué estudiar o a qué dedicarse.",
          paragraphs: [
            "Un proceso para pensar intereses, deseos, expectativas y posibilidades reales. También para quienes necesitan revisar una elección ya iniciada.",
          ],
          link: { href: "/orientacion-vocacional-necochea", label: "Conocer el proceso de orientación vocacional" },
        },
        {
          id: "alcance",
          eyebrow: "Alcance del trabajo",
          title: "Un trabajo centrado en la orientación.",
          list: ["Orientación a familias", "Orientación vocacional", "Reorientación vocacional", "Decisiones educativas y trayectorias formativas"],
          paragraphs: [
            "Para que la consulta sea lo más útil posible: en esta área no se realizan evaluaciones diagnósticas ni tratamientos de dificultades de aprendizaje.",
          ],
        },
      ]}
      faqs={[faqs.evaluaciones, faqs.quienesOV, faqs.obrasSociales, faqs.online, faqs.donde, faqs.primeraConsulta]}
    />
  );
}
