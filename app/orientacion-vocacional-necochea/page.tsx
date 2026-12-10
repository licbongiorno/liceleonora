import type { Metadata } from "next";
import ServicePage from "@/components/pages/ServicePage";
import { faqs, vocationalSteps } from "@/lib/content";
import { site } from "@/lib/site";

const path = "/orientacion-vocacional-necochea";
const description =
  "Orientación vocacional y reorientación vocacional en Necochea y online. Un proceso para pensar intereses, deseos y proyectos de vida, que no se reduce a un test. Lic. Eleonora Pusineri Iglesias.";

export const metadata: Metadata = {
  title: "Orientación vocacional en Necochea · Reorientación vocacional",
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title: "Orientación vocacional en Necochea · Eleonora Pusineri Iglesias", description },
};

export default function Page() {
  return (
    <ServicePage
      path={path}
      breadcrumb="Orientación vocacional"
      eyebrow="Orientación y reorientación vocacional"
      h1="Orientación vocacional en Necochea"
      tagline="Elegir un camino también implica descubrir quiénes somos."
      lead="Un proceso para jóvenes que están terminando la secundaria y para personas adultas que quieren revisar su recorrido. Presencial en Necochea y online."
      summary={`La orientación vocacional con ${site.name}, Licenciada en Psicología y Psicopedagoga, es un proceso de encuentros para pensar intereses, deseos, expectativas y posibilidades reales, y construir un proyecto propio. No se reduce a un test. También ofrece reorientación vocacional para quienes ya iniciaron un camino que no los representa, y orientación a las familias. Atención en Necochea y online.`}
      area="orientacion"
      ctaLabel="Consultar por orientación"
      image="hero"
      schema={{
        name: "Orientación vocacional en Necochea",
        serviceType: "Orientación vocacional",
        description,
      }}
      blocks={[
        {
          id: "para-quien",
          eyebrow: "Para quién",
          title: "Para quienes están frente a una elección.",
          paragraphs: [
            "Para jóvenes que terminan la escuela secundaria y se preguntan qué estudiar o a qué dedicarse. Para personas adultas que quieren empezar, retomar o cambiar un recorrido formativo o laboral.",
            "También para las familias, que muchas veces acompañan esas decisiones con sus propias preguntas y expectativas.",
          ],
        },
        {
          id: "proceso",
          eyebrow: "El proceso",
          title: "Cinco movimientos para construir una elección.",
          steps: vocationalSteps.map((s) => ({ title: s.title, text: s.text })),
        },
        {
          id: "no-es-un-test",
          eyebrow: "No es un test",
          title: "Una elección no se resuelve con un resultado.",
          paragraphs: [
            "Los cuestionarios pueden aportar información, pero una elección vocacional pone en juego la historia, los vínculos, el deseo y el contexto de cada persona. Por eso el trabajo se apoya en la conversación, la exploración de información real y el tiempo necesario para pensar.",
          ],
        },
        {
          id: "reorientacion",
          eyebrow: "Reorientación vocacional",
          title: "Revisar un camino no es fracasar.",
          paragraphs: [
            "Muchas personas empiezan una carrera, un estudio o un trabajo y, con el tiempo, sienten que ya no los representa. La reorientación vocacional acompaña ese momento: revisar lo recorrido, recuperar lo aprendido y abrir nuevas posibilidades, sin culpa ni apuro.",
          ],
        },
        {
          id: "familias",
          eyebrow: "Orientación a familias",
          title: "Acompañar sin decidir por otros.",
          paragraphs: [
            "Las familias también forman parte de la elección. La orientación a familias ofrece un espacio para pensar cómo acompañar las decisiones educativas de hijas e hijos respetando su singularidad.",
          ],
          link: { href: "/psicopedagoga-necochea", label: "Ver orientación a familias y decisiones educativas" },
        },
      ]}
      faqs={[faqs.test, faqs.quienesOV, faqs.reorientacion, faqs.online, faqs.obrasSociales, faqs.evaluaciones, faqs.primeraConsulta]}
    />
  );
}
