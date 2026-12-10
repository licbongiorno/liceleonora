"use client";

import { Fragment, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Leaf } from "@/components/ui/Icons";

const NAME = "Eleonora";
const MESSAGE = "Un espacio para escuchar, comprender y acompañar.";

/**
 * Experiencia de entrada (≈3 s, una vez por sesión, solo en la home).
 *
 *  Fase 1 · Aparición   círculo orgánico, trazo curvo, hojas y el nombre.
 *  Fase 2 · Revelación  el círculo se expande y aparece el mensaje.
 *  Fase 3 · Hero        el telón se retira con un borde curvo y entra el hero.
 *
 * No bloquea: el contenido ya está renderizado debajo, y cualquier gesto
 * (scroll, tecla, toque, clic) acelera la secuencia hasta el final.
 */
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || html.dataset.intro === "done") return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const q = gsap.utils.selector(el);
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      html.dataset.intro = "done";
      try {
        sessionStorage.setItem("ep-intro", "1");
      } catch {}
      window.dispatchEvent(new Event("intro:done"));
    };

    const cover = () => {
      const circle = q(".i-circle")[0] as HTMLElement | undefined;
      const size = circle?.offsetWidth || 300;
      return (Math.hypot(window.innerWidth, window.innerHeight) / size) * 1.15;
    };

    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: finish });

    // Fase 1 — Aparición
    tl.fromTo(q(".i-circle"), { scale: 0 }, { scale: 1, duration: 1.1 }, 0)
      .to(q(".i-line"), { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, 0.05)
      .fromTo(q(".i-name > span"), { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 0.95, stagger: 0.035 }, 0.2)
      .fromTo(q(".i-sub"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.7 }, 0.55);
    if (!mobile) {
      tl.fromTo(
        q(".i-leaf"),
        { opacity: 0, y: 30, rotate: (i) => (i % 2 ? 25 : -25) },
        { opacity: 1, y: 0, rotate: 0, duration: 1.4, stagger: 0.08, ease: "power3.out" },
        0.1,
      ).to(q(".i-leaf"), { y: (i) => (i % 2 ? -18 : -30), x: (i) => (i % 2 ? 12 : -10), duration: 1.6, ease: "sine.inOut" }, 1);
    }

    // Fase 2 — Revelación
    tl.to(q(".i-name > span"), { yPercent: -115, duration: 0.55, stagger: 0.02, ease: "power3.in" }, 1.05)
      .to(q(".i-sub, .i-line, .i-leaf"), { opacity: 0, duration: 0.4, ease: "power1.out" }, 1.05)
      .to(q(".i-circle"), { scale: cover, duration: 1, ease: "expo.inOut" }, 1.1)
      .fromTo(q(".i-msg .w > span"), { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.05 }, 1.45);

    // Fase 3 — Hero: el telón se retira con un borde orgánico
    tl.add(() => {
      window.dispatchEvent(new Event("intro:reveal"));
    }, 2.35).to(
      el,
      { clipPath: "ellipse(140% 0% at 50% 0%)", duration: 0.85, ease: "expo.inOut" },
      2.3,
    );

    if (mobile) tl.timeScale(1.15);

    // Cualquier gesto acelera hasta el final (no bloquea la navegación).
    const speedUp = () => {
      if (!finished) tl.timeScale(4);
    };
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((ev) => window.addEventListener(ev, speedUp, { passive: true, once: true }));

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, speedUp));
      tl.kill();
      finish();
    };
  }, []);

  return (
    <div ref={root} className="intro" aria-hidden="true" style={{ clipPath: "ellipse(140% 150% at 50% 0%)" }}>
      <div className="i-circle absolute left-1/2 top-1/2 size-[64vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-arena md:size-[44vmin]" style={{ transform: "scale(0)" }} />

      <svg viewBox="0 0 600 600" className="pointer-events-none absolute left-1/2 top-1/2 size-[92vmin] -translate-x-1/2 -translate-y-1/2 md:size-[66vmin]" fill="none">
        <path
          className="i-line"
          pathLength={1}
          style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
          d="M40 380C90 250 190 170 300 190s170 140 250 40"
          stroke="#D98962"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      <Leaf className="i-leaf absolute left-[18%] top-[22%] hidden w-7 text-salvia opacity-0 md:block" />
      <Leaf className="i-leaf absolute right-[20%] top-[28%] hidden w-5 rotate-45 text-naranja opacity-0 md:block" />
      <Leaf className="i-leaf absolute bottom-[22%] left-[26%] hidden w-4 -rotate-12 text-terracota opacity-0 md:block" />
      <Leaf className="i-leaf absolute bottom-[18%] right-[25%] hidden w-8 rotate-[160deg] text-bosque/70 opacity-0 md:block" />

      <div className="relative flex flex-col items-center px-6 text-center">
        <p className="i-name flex overflow-hidden pb-2 font-serif text-[clamp(3.2rem,12vw,8.5rem)] italic leading-none text-tinta">
          {NAME.split("").map((c, i) => (
            <span key={i} className="inline-block" style={{ transform: "translateY(115%)" }}>
              {c}
            </span>
          ))}
        </p>
        <p className="i-sub eyebrow mt-3 text-tierra opacity-0">Psicología · Orientación</p>
      </div>

      <p className="i-msg absolute inset-x-0 top-1/2 mx-auto max-w-[16ch] -translate-y-1/2 px-6 text-center font-serif text-[clamp(2rem,6.5vw,4.6rem)] leading-[1.08] text-tinta md:max-w-[20ch]">
        {MESSAGE.split(" ").map((w, i) => (
          <Fragment key={i}>
            <span className="w">
              <span style={{ transform: "translateY(115%)" }}>{w}</span>
            </span>{" "}
          </Fragment>
        ))}
      </p>
    </div>
  );
}
