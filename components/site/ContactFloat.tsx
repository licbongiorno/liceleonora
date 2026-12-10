"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { contactHref, contactChannelLabel, hasWhatsApp } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Botón flotante de contacto. Aparece después del hero, se oculta cuando la
 * sección de contacto está en pantalla y hace un único pulso discreto al
 * aparecer (sin animaciones infinitas).
 */
export default function ContactFloat() {
  const [show, setShow] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const contact = document.getElementById("contacto");
    let io: IntersectionObserver | undefined;
    if (contact) {
      io = new IntersectionObserver(([entry]) => setContactVisible(entry.isIntersecting), { threshold: 0.15 });
      io.observe(contact);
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
          className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-[80] flex items-center gap-0 rounded-full bg-bosque p-1.5 text-marfil shadow-[0_18px_40px_-16px_rgba(54,67,54,.7)] transition-colors duration-500 hover:bg-bosque-deep md:right-8"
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
