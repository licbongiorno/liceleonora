import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { site } from "@/lib/site";
import MotionSystem from "@/components/site/MotionSystem";

export const metadata: Metadata = pageMeta({
  path: "/privacidad",
  title: "Aviso de privacidad",
  socialTitle: "Aviso de privacidad · Eleonora Pusineri Iglesias",
  description: "Cómo se tratan los datos enviados a través del sitio de Eleonora Pusineri Iglesias, Licenciada en Psicología y Psicopedagoga en Necochea.",
});

export default function Privacidad() {
  return (
    <article className="container-x max-w-4xl pb-28 pt-[calc(var(--header-h)+4rem)]">
      <p className="eyebrow mb-6 text-terracota-deep">Información legal</p>
      <h1 className="font-serif text-title text-tinta">Aviso de privacidad</h1>
      <div className="mt-12 grid gap-6 text-[1.05rem] leading-[1.8] text-tierra [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-tinta">
        <p>
          Este sitio pertenece a {site.name}, {site.professions.join(" y ")} ({site.matriculaFull}), con consultorio en {site.locality},{" "}
          {site.regionFull}.
        </p>
        <h2>Qué datos se recogen</h2>
        <p>
          Solo los que decidís enviar a través del formulario de contacto (nombre, email o teléfono, localidad, modalidad y mensaje) o
          por WhatsApp e Instagram. El sitio no utiliza cookies publicitarias ni herramientas de seguimiento de terceros.
        </p>
        <h2>Para qué se usan</h2>
        <p>
          Exclusivamente para responder tu consulta y coordinar una eventual entrevista. No se comparten con terceros ni se utilizan con
          fines comerciales.
        </p>
        <h2>Confidencialidad</h2>
        <p>
          Toda la información que compartas se trata con la reserva propia del secreto profesional. Te sugiero no incluir en el
          formulario datos sensibles que prefieras conversar en la entrevista.
        </p>
        <h2>Tus derechos</h2>
        <p>
          Conforme a la Ley 25.326 de Protección de Datos Personales, podés solicitar el acceso, la rectificación o la supresión de tus
          datos escribiendo por los canales de contacto de este sitio. La Agencia de Acceso a la Información Pública, en su carácter de
          órgano de control de la Ley 25.326, tiene la atribución de atender las denuncias y reclamos que se interpongan con relación al
          incumplimiento de las normas sobre protección de datos personales.
        </p>
        <h2>Urgencias</h2>
        <p>
          Este sitio no es un servicio de urgencias. Ante una situación de riesgo, comunicate con el 911 o acercate a la guardia del
          hospital más cercano.
        </p>
        <p className="mt-6 text-sm">Última actualización: {site.updated.split("-").reverse().join("/")}.</p>
        <p>
          <Link href="/" className="link-underline text-tinta">
            Volver al inicio
          </Link>
        </p>
      </div>
      <MotionSystem />
    </article>
  );
}
