"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";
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
    let cancelled = false;
    let fast = false;
    let tl: gsap.core.Timeline | null = null;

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

    // Fase 1 · Aparición: corre en CSS desde el primer pintado (no espera al JS).
    const css = el.getAnimations({ subtree: true });

    // Fija el estado final de la fase 1 en estilos inline y retira el CSS.
    const settle = () => {
      gsap.set(q(".i-circle"), { scale: 1 });
      gsap.set(q(".i-name > span"), { yPercent: 0, y: 0 });
      gsap.set(q(".i-sub, .i-leaf"), { opacity: 1, y: 0 });
      gsap.set(q(".i-line"), { strokeDashoffset: 0 });
      css.forEach((a) => a.cancel());
    };

    const run = (late: boolean) => {
      if (cancelled || tl) return;
      settle();
      tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: finish });

      // Fase 2 · Revelación: el círculo se expande y aparece el mensaje.
      if (!late) {
        tl.to(q(".i-name > span"), { yPercent: -115, duration: 0.55, stagger: 0.02, ease: "power3.in" }, 0)
          .to(q(".i-sub, .i-line, .i-leaf"), { opacity: 0, duration: 0.4, ease: "power1.out" }, 0);
        if (mobile) tl.to(q(".i-circle"), { scale: 1.2, opacity: 0, duration: 0.8, ease: "power2.inOut" }, 0);
        else tl.to(q(".i-circle"), { scale: cover, duration: 1, ease: "expo.inOut" }, 0.05);
        tl.fromTo(q(".i-msg .w > span"), { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.05 }, 0.5);
      }

      // Fase 3 · Hero: el telón se retira con un borde orgánico.
      const at = late ? 0 : 1.3;
      tl.add(() => {
        window.dispatchEvent(new Event("intro:reveal"));
      }, at).to(el, { clipPath: "ellipse(140% 0% at 50% 0%)", duration: 0.85, ease: "expo.inOut" }, at + 0.05);

      if (mobile) tl.timeScale(1.45);
      if (fast) tl.timeScale(4);
    };

    // En equipos lentos, si el JS llega tarde no se alarga la espera: directo al hero.
    if (performance.now() > 2800 || !css.length) run(performance.now() > 2800);
    else Promise.all(css.map((a) => a.finished)).then(() => run(false), () => run(false));

    // Cualquier gesto acelera hasta el final (no bloquea la navegación).
    const speedUp = () => {
      if (finished) return;
      fast = true;
      css.forEach((a) => {
        try {
          a.finish();
        } catch {}
      });
      tl?.timeScale(4);
    };
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((ev) => window.addEventListener(ev, speedUp, { passive: true, once: true }));

    return () => {
      cancelled = true;
      events.forEach((ev) => window.removeEventListener(ev, speedUp));
      tl?.kill();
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

      <Leaf style={{ "--i": 0 } as CSSProperties} className="i-leaf absolute left-[18%] top-[22%] hidden w-7 text-salvia opacity-0 md:block" />
      <Leaf style={{ "--i": 1 } as CSSProperties} className="i-leaf absolute right-[20%] top-[28%] hidden w-5 rotate-45 text-naranja opacity-0 md:block" />
      <Leaf style={{ "--i": 2 } as CSSProperties} className="i-leaf absolute bottom-[22%] left-[26%] hidden w-4 -rotate-12 text-terracota opacity-0 md:block" />
      <Leaf style={{ "--i": 3 } as CSSProperties} className="i-leaf absolute bottom-[18%] right-[25%] hidden w-8 rotate-[160deg] text-bosque/70 opacity-0 md:block" />

      <div className="relative flex flex-col items-center px-6 text-center">
        <p className="i-name flex overflow-hidden pb-2 font-serif text-[clamp(3.2rem,12vw,8.5rem)] italic leading-none text-tinta">
          {NAME.split("").map((c, i) => (
            <span key={i} className="inline-block" style={{ transform: "translateY(115%)", "--i": i } as CSSProperties}>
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
