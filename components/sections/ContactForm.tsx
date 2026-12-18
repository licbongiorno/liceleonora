"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2, Send } from "lucide-react";
import { contactHref, contactChannelLabel, hasWhatsApp, type Area } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

const areaLabel: Record<Exclude<Area, "general">, string> = {
  psicologia: "Psicología",
  orientacion: "Orientación (vocacional / familias)",
};

const field =
  "peer w-full rounded-2xl border border-tierra/25 bg-papel px-4 pb-3 pt-6 text-[1rem] text-tinta outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-transparent focus:border-bosque focus:shadow-[0_0_0_3px_rgba(71,87,71,.15)]";
const floating =
  "pointer-events-none absolute left-4 top-4 origin-left text-[0.95rem] text-tierra transition-all duration-300 peer-focus:top-2 peer-focus:text-[0.72rem] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[0.72rem]";

export default function ContactForm({ defaultArea = "psicologia" }: { defaultArea?: Exclude<Area, "general"> }) {
  const [status, setStatus] = useState<Status>("idle");
  const [area, setArea] = useState<Exclude<Area, "general">>(defaultArea);
  const [fallbackText, setFallbackText] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setError("");
    setStatus("sending");

    const composed = [
      `Hola Eleonora, soy ${data.nombre}.`,
      `Consulta: ${areaLabel[area]}. Modalidad: ${data.modalidad}.`,
      data.localidad ? `Localidad: ${data.localidad}.` : "",
      data.mensaje,
      `Contacto: ${data.contacto}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, area }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; fallback?: boolean; error?: string };
      if (res.ok && json.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (json.fallback) {
        setFallbackText(composed);
        setStatus("fallback");
        return;
      }
      setError(json.error || "No pudimos enviar el mensaje. Probá nuevamente o escribime directamente.");
      setStatus("error");
    } catch {
      setFallbackText(composed);
      setStatus("fallback");
    }
  }

  return (
    <div className="relative rounded-[2rem] bg-marfil p-6 shadow-[0_30px_70px_-45px_rgba(47,41,37,.55)] md:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[28rem] flex-col items-start justify-center"
            role="status"
          >
            <span className="mb-6 grid size-14 place-items-center rounded-full bg-salvia text-bosque-deep">
              <Check size={24} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <p className="font-serif text-3xl text-tinta">Gracias por escribir.</p>
            <p className="mt-4 max-w-[40ch] leading-relaxed text-tierra">
              Recibí tu mensaje. Te respondo personalmente para coordinar, según la disponibilidad de turnos.
            </p>
            <button type="button" onClick={() => setStatus("idle")} className="link-underline mt-8 text-sm text-tinta">
              Enviar otra consulta
            </button>
          </motion.div>
        ) : status === "fallback" ? (
          <motion.div
            key="fallback"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[28rem] flex-col items-start justify-center"
            role="status"
          >
            <p className="eyebrow mb-4 text-terracota-deep">Último paso</p>
            <p className="font-serif text-3xl leading-tight text-tinta">Tu mensaje está listo para enviar por {contactChannelLabel}.</p>
            <pre className="mt-6 w-full whitespace-pre-wrap rounded-2xl bg-arena/60 p-5 font-sans text-[0.92rem] leading-relaxed text-tinta">
              {fallbackText}
            </pre>
            {!hasWhatsApp && (
              <p className="mt-4 text-[0.9rem] text-tierra">Copiá el mensaje y pegalo en el chat de Instagram.</p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(fallbackText);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2500);
                } catch {}
              }}
              className="inline-flex items-center gap-2 rounded-full border border-tierra/30 px-6 py-3.5 text-sm text-tinta transition-colors hover:border-bosque"
            >
              {copied ? "Copiado" : "Copiar mensaje"}
            </button>
            <a
              href={contactHref(area, fallbackText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-bosque px-6 py-3.5 text-sm font-medium text-marfil transition-colors hover:bg-terracota hover:text-tinta"
            >
              Abrir {contactChannelLabel} <Send size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
            </div>
            <button type="button" onClick={() => setStatus("idle")} className="link-underline mt-6 text-sm text-tierra">
              Volver al formulario
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={onSubmit}
            className="grid gap-4"
            aria-describedby="form-nota"
          >
            <fieldset>
              <legend className="mb-3 text-[0.9rem] text-tierra">¿Sobre qué querés consultar?</legend>
              <div className="grid grid-cols-2 gap-2 rounded-full bg-arena/70 p-1.5" role="radiogroup">
                {(Object.keys(areaLabel) as Exclude<Area, "general">[]).map((k) => (
                  <label
                    key={k}
                    className={`relative cursor-pointer rounded-full px-3 py-2.5 text-center text-[0.88rem] transition-colors duration-300 md:text-[0.95rem] ${
                      area === k ? "text-marfil" : "text-tinta hover:text-terracota-deep"
                    }`}
                  >
                    <input type="radio" name="area_ui" value={k} checked={area === k} onChange={() => setArea(k)} className="peer sr-only" />
                    {area === k && (
                      <motion.span layoutId="area-pill" className="absolute inset-0 rounded-full bg-bosque peer-focus-visible:ring-2" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    <span className="relative">{k === "psicologia" ? "Psicología" : "Orientación"}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="relative">
              <input id="f-nombre" name="nombre" required minLength={2} maxLength={80} autoComplete="name" placeholder="Nombre" className={field} />
              <label htmlFor="f-nombre" className={floating}>
                Nombre
              </label>
            </div>

            <div className="relative">
              <input id="f-contacto" name="contacto" required minLength={6} maxLength={120} autoComplete="email" placeholder="Email o teléfono" className={field} />
              <label htmlFor="f-contacto" className={floating}>
                Email o teléfono
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="relative">
                <select id="f-modalidad" name="modalidad" defaultValue="Presencial (Necochea)" className={`${field} appearance-none`}>
                  <option>Presencial (Necochea)</option>
                  <option>Online</option>
                  <option>Todavía no lo sé</option>
                </select>
                <label htmlFor="f-modalidad" className="pointer-events-none absolute left-4 top-2 text-[0.72rem] text-tierra">
                  Modalidad
                </label>
              </div>
              <div className="relative">
                <input id="f-localidad" name="localidad" maxLength={80} autoComplete="address-level2" placeholder="Localidad" className={field} />
                <label htmlFor="f-localidad" className={floating}>
                  Localidad (opcional)
                </label>
              </div>
            </div>

            <div className="relative">
              <textarea id="f-mensaje" name="mensaje" required minLength={10} maxLength={1500} rows={4} placeholder="Mensaje" className={`${field} resize-none`} />
              <label htmlFor="f-mensaje" className={floating}>
                Contame brevemente tu consulta
              </label>
            </div>

            {/* Honeypot anti-spam */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="f-web">No completar</label>
              <input id="f-web" name="web" tabIndex={-1} autoComplete="off" />
            </div>

            <label className="flex items-start gap-3 text-[0.88rem] leading-relaxed text-tierra">
              <input type="checkbox" name="privacidad" required className="mt-0.5 size-5 shrink-0 accent-bosque" />
              <span>
                Acepto el{" "}
                <Link href="/privacidad" className="underline decoration-tierra/40 underline-offset-2 hover:text-tinta">
                  aviso de privacidad
                </Link>
                . Mis datos solo se usarán para responder esta consulta.
              </span>
            </label>

            {status === "error" && (
              <p role="alert" className="rounded-xl bg-terracota/15 px-4 py-3 text-[0.9rem] text-tinta">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="group mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-bosque px-7 py-4 text-[0.98rem] font-medium text-marfil transition-[background-color,color,translate] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:bg-terracota hover:text-tinta disabled:opacity-70"
            >
              {status === "sending" ? (
                <>
                  Enviando <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                </>
              ) : (
                <>
                  Enviar consulta
                  <Send size={16} strokeWidth={1.8} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                </>
              )}
            </button>
            <p id="form-nota" className="text-center text-[0.8rem] text-tierra">
              La disponibilidad de turnos es limitada. Respondo cada mensaje de forma personal.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
