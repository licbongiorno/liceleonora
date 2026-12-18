"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { contactHref, contactChannelLabel, hasWhatsApp } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Contacto siempre a mano. Aparece después del hero y se oculta cuando la
 * sección de contacto o el pie están en pantalla.
 *  - Celular: barra inferior de ancho completo (no tapa el texto, se toca con el pulgar).
 *  - Escritorio: botón flotante con un único pulso discreto al aparecer.
 */
export default function ContactFloat() {
  const [show, setShow] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = [document.getElementById("contacto"), document.querySelector("footer")].filter(Boolean) as Element[];
    const seen = new Map<Element, boolean>();
    let io: IntersectionObserver | undefined;
    if (targets.length) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => seen.set(e.target, e.isIntersecting));
          setContactVisible([...seen.values()].some(Boolean));
        },
        { threshold: 0.05 },
      );
      targets.forEach((t) => io!.observe(t));
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const visible = show && !contactVisible;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="bar"
          initial={reduce ? { opacity: 0 } : { y: "110%" }}
          animate={reduce ? { opacity: 1 } : { y: 0 }}
          exit={reduce ? { opacity: 0 } : { y: "110%" }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className="fixed inset-x-0 bottom-0 z-[80] border-t border-tierra/10 bg-marfil/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden"
        >
          <a
            href={contactHref("general")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-3 rounded-full bg-bosque px-5 text-[0.95rem] font-medium text-marfil shadow-[0_14px_30px_-18px_rgba(54,67,54,.8)] active:scale-[.98]"
          >
            {hasWhatsApp ? <WhatsAppIcon size={20} /> : <MessageCircle size={20} strokeWidth={1.7} aria-hidden="true" />}
            Solicitar una consulta por {contactChannelLabel}
          </a>
        </motion.div>
      )}
      {visible && (
        <motion.a
          key="float"
          href={contactHref("general")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Escribir por ${contactChannelLabel} para solicitar una consulta`}
          data-cursor="link"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-8 z-[80] hidden items-center gap-0 rounded-full bg-bosque p-1.5 text-marfil shadow-[0_18px_40px_-16px_rgba(54,67,54,.7)] transition-colors duration-500 hover:bg-bosque-deep md:flex"
        >
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:max-w-40 group-hover:pl-4 group-hover:pr-2 group-hover:opacity-100 group-focus-visible:max-w-40 group-focus-visible:pl-4 group-focus-visible:pr-2 group-focus-visible:opacity-100">
            Escribime
          </span>
          <span className="relative grid size-12 place-items-center rounded-full bg-terracota text-tinta">
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-terracota"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 1.6, ease: "easeOut", repeat: 1, repeatDelay: 0.4, delay: 0.5 }}
              />
            )}
            <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-12 group-hover:scale-110">
              {hasWhatsApp ? <WhatsAppIcon size={22} /> : <MessageCircle size={22} strokeWidth={1.7} aria-hidden="true" />}
            </span>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
