"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { nav, servicePages, site, contactHref, contactChannelLabel } from "@/lib/site";
import { InstagramIcon } from "@/components/ui/Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Estado de scroll: fondo al bajar, se oculta al descender y vuelve al subir.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 480 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y <= 480) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar el menú al navegar (ajuste durante el render, sin efecto).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  const contactAnchor = pathname === "/privacidad" ? "/#contacto" : "#contacto";

  // Bloqueo de scroll, Escape y foco cuando el menú está abierto.
  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a, button");
        const items = [toggleRef.current!, ...Array.from(f)];
        const first = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.__lenis?.start();
    };
  }, [open]);

  const shell = scrolled || open ? "bg-marfil/95 md:bg-marfil/85 md:backdrop-blur-md shadow-[0_1px_0_rgba(102,86,76,.12)]" : "bg-transparent";

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 ${open ? "z-[95]" : "z-50"} transition-[translate,background-color,box-shadow] duration-700 ease-[var(--ease-out-expo)] ${shell} ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" className="group relative z-10 flex items-center gap-3">
          <span aria-hidden="true" className="relative grid size-9 place-items-center rounded-full bg-arena transition-colors duration-500 group-hover:bg-terracota">
            <span className="font-serif text-lg italic leading-none text-tinta">E</span>
            <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-salvia transition-transform duration-500 group-hover:scale-125" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="whitespace-nowrap font-serif text-[1.05rem] text-tinta">Eleonora Pusineri Iglesias</span>
            <span className="whitespace-nowrap text-[0.68rem] uppercase tracking-[0.2em] text-tierra">Psicología · Orientación</span>
          </span>
          <span className="sr-only">, ir al inicio</span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 xl:flex 2xl:gap-8">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="link-underline whitespace-nowrap py-1 text-[0.92rem] text-tierra transition-colors hover:text-tinta">
              {item.label}
            </a>
          ))}
          <a
            href={contactAnchor}
            className="group/c inline-flex whitespace-nowrap items-center gap-2 rounded-full bg-bosque px-5 py-2.5 text-[0.9rem] font-medium text-marfil transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:bg-terracota hover:text-tinta"
          >
            Solicitar consulta
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-terracota transition-colors duration-500 group-hover/c:bg-bosque" />
          </a>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="relative z-10 grid size-12 place-items-center rounded-full border border-tierra/25 xl:hidden"
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 top-0 h-px w-5 bg-tinta transition-transform duration-500 ease-[var(--ease-out-expo)] ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-px bg-tinta transition-all duration-500 ease-[var(--ease-out-expo)] ${open ? "w-5 -translate-y-1.5 -rotate-45" : "w-3"}`} />
          </span>
        </button>
      </div>
    </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            className="fixed inset-0 z-[90] flex flex-col bg-marfil pt-[calc(var(--header-h)+1.5rem)] xl:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 3.25rem) 2.4rem)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 3.25rem) 2.4rem)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 3.25rem) 2.4rem)" }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-arena/80" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 left-40 size-40 rounded-full bg-salvia/40" />
            <nav aria-label="Menú móvil" className="container-x relative flex flex-1 flex-col overflow-y-auto">
              <ul className="flex flex-col">
                {[...nav, { href: contactAnchor, label: "Contacto" }].map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-tierra/15">
                    <motion.a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-3 font-serif text-[1.75rem] leading-tight text-tinta"
                      initial={reduce ? false : { y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {item.label}
                      <span className="font-sans text-xs tracking-[0.2em] text-tierra">0{i + 1}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <motion.div
                className="mt-6 flex flex-col text-[0.95rem] text-tierra"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <p className="eyebrow mb-2 text-terracota-deep">Páginas</p>
                {servicePages.map((p) => (
                  <Link key={p.href} href={p.href} className="flex min-h-11 items-center text-tinta">
                    {p.label}
                  </Link>
                ))}
              </motion.div>
              <motion.div
                className="mb-[max(2rem,env(safe-area-inset-bottom))] mt-auto flex flex-wrap gap-3 pt-10"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <a href={contactHref("general")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-bosque px-6 py-3.5 text-sm font-medium text-marfil">
                  Escribir por {contactChannelLabel}
                </a>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-tierra/30 px-5 py-3.5 text-sm text-tinta">
                  <InstagramIcon size={18} /> Instagram
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
