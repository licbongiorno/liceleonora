import type { Metadata } from "next";
import ServicePage from "@/components/pages/ServicePage";
import { faqs, psychology } from "@/lib/content";
import { site } from "@/lib/site";

const path = "/psicologia-necochea";
const description =
  "Psicóloga clínica en Necochea: Lic. Eleonora Pusineri Iglesias (MP 40295). Psicoterapia individual para adultos, terapia de pareja y orientación a familias. Presencial y online.";

export const metadata: Metadata = {
  title: "Psicóloga en Necochea · Psicoterapia y terapia de pareja",
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title: "Psicóloga en Necochea · Eleonora Pusineri Iglesias", description },
};

export default function Page() {
  return (
    <ServicePage
      path={path}
      breadcrumb="Psicología clínica"
      eyebrow="Psicóloga clínica en Necochea"
      h1="Psicología clínica en Necochea"
      tagline={psychology.title}
      lead="Psicoterapia individual para adultos jóvenes, adultos y adultos mayores, terapia de pareja y orientación a familias. Atención presencial en Necochea y online para otras localidades."
      summary={`${site.name} es Licenciada en Psicología (${site.matricula}, provincia de Buenos Aires) con ${site.yearsClinical} años de experiencia. Atiende en Necochea, zona centro y playa, y online. Ofrece psicoterapia individual, terapia de pareja y orientación a familias desde un enfoque psicoanalítico en clave social y con perspectiva de derechos. La atención es particular, sin obras sociales ni prepagas.`}
      area="psicologia"
      ctaLabel="Consultar por psicología"
      image="portrait"
      schema={{
        name: "Psicología clínica en Necochea",
        serviceType: "Psicoterapia",
        description,
      }}
      blocks={[
        {
          id: "individual",
          eyebrow: "Psicoterapia individual",
          title: "Un tiempo propio para pensar lo que pasa.",
          paragraphs: [
            "La psicoterapia individual es un espacio para hablar de aquello que preocupa, duele o se repite. A partir de la palabra se abre la posibilidad de comprender de otra manera lo que nos sucede y de encontrar formas nuevas de estar con uno mismo y con los demás.",
            "Está dirigida a adultos jóvenes, adultos y adultos mayores. Cada proceso se arma a medida: la frecuencia, la modalidad y los tiempos se conversan desde la primera entrevista.",
          ],
        },
        {
          id: "pareja",
          eyebrow: "Terapia de pareja",
          title: "Cuando el vínculo necesita otra conversación.",
          paragraphs: [
            "La terapia de pareja ofrece un espacio para pensar juntos los conflictos, la comunicación, los acuerdos y los momentos de crisis. No se trata de encontrar culpables, sino de comprender qué está pasando en el vínculo y qué lugar quiere ocupar cada uno.",
          ],
        },
        {
          id: "familias",
          eyebrow: "Orientación a familias",
          title: "Acompañar a quienes acompañan.",
          paragraphs: [
            "Un espacio para madres, padres y referentes que atraviesan preguntas sobre la crianza, los cambios o situaciones difíciles en la familia. La orientación ayuda a ordenar lo que está pasando y a encontrar modos posibles de intervenir.",
          ],
          link: { href: "/psicopedagoga-necochea", label: "Ver orientación a familias y decisiones educativas" },
        },
        {
          id: "motivos",
          eyebrow: "Motivos de consulta",
          title: "Algunas de las razones por las que se consulta.",
          list: psychology.topics,
          paragraphs: [
            "No hace falta tener un “problema grave” para consultar. A veces basta con sentir que algo no anda bien, o con querer entender mejor lo que se está viviendo.",
          ],
        },
        {
          id: "proceso",
          eyebrow: "Cómo es el proceso",
          title: "Del primer mensaje a un espacio propio.",
          steps: [
            {
              title: "Primer contacto",
              text: "Me escribís por WhatsApp, Instagram o el formulario, contando brevemente tu consulta. Respondo personalmente para coordinar.",
            },
            {
              title: "Primera entrevista",
              text: "Nos conocemos, escucho el motivo de consulta y acordamos el encuadre: frecuencia, modalidad (presencial u online) y honorarios.",
            },
            {
              title: "Encuentros regulares",
              text: "El proceso avanza con encuentros periódicos. Su duración depende de cada persona y de lo que se vaya trabajando.",
            },
          ],
        },
      ]}
      faqs={[faqs.obrasSociales, faqs.online, faqs.donde, faqs.edades, faqs.pareja, faqs.primeraConsulta, faqs.urgencias]}
    />
  );
}
