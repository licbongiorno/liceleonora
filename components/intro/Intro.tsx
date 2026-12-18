"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "gsap";
import { Leaf } from "@/components/ui/Icons";
import { site } from "@/lib/site";

const NAME = "Eleonora";
const SERVICES = ["Psicoterapia individual", "Terapia de pareja", "Orientación a familias", "Orientación vocacional"];
const VERBS = ["Escuchar.", "Comprender.", "Acompañar."];

/**
 * Experiencia de entrada (≈5 s, una vez por sesión, solo en la home).
 *
 *  Escena 1 · Presentación  círculo orgánico, anillo trazado, hojas, nombre y profesión (CSS, primer pintado).
 *  Escena 2 · Servicios     los cuatro servicios se suceden en máscara, con índice y barra de progreso.
 *  Escena 3 · Propósito     «Escuchar. Comprender. Acompañar.» mientras el círculo cubre la pantalla.
 *  Escena 4 · Hero          el telón se retira con un borde curvo y entra el hero.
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
    const drift: gsap.core.Tween[] = [];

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

    // Escena 1: corre en CSS desde el primer pintado (no espera al JS).
    const css = el.getAnimations({ subtree: true });

    // Fija el estado final de la escena 1 en estilos inline y retira el CSS.
    const settle = () => {
      gsap.set(q(".i-circle"), { scale: 1 });
      gsap.set(q(".i-ring"), { strokeDashoffset: 0 });
      gsap.set(q(".i-name > span"), { yPercent: 0, y: 0 });
      gsap.set(q(".i-sub, .i-leaf, .i-meta"), { opacity: 1, y: 0 });
      gsap.set(q(".i-progress"), { scaleX: 0.18 });
      // Los textos enmascarados parten de abajo; se normaliza el transform inline a yPercent.
      gsap.set(q(".i-svc > span, .i-num"), { y: 0, yPercent: 110 });
      gsap.set(q(".i-verb > span"), { y: 0, yPercent: 115 });
      css.forEach((a) => a.cancel());
    };

    const run = (late: boolean) => {
      if (cancelled || tl) return;
      settle();
      tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: finish });

      if (!late) {
        // Movimiento ambiental: hojas y anillo respiran mientras dura la intro.
        q(".i-leaf").forEach((leaf, i) => {
          drift.push(gsap.to(leaf, { y: i % 2 ? -18 : 14, rotate: i % 2 ? 14 : -10, duration: 3.2, ease: "sine.inOut" }));
        });
        drift.push(gsap.to(q(".i-orbit"), { rotation: 70, svgOrigin: "300 300", duration: 5, ease: "none" }));

        const STEP = 0.66;
        const S = 0.3; // inicio de servicios
        const end = S + SERVICES.length * STEP;

        // Escena 2 · Servicios
        tl.to(q(".i-name > span"), { yPercent: -115, duration: 0.5, stagger: 0.02, ease: "power3.in" }, 0)
          .to(q(".i-sub"), { opacity: 0, y: -10, duration: 0.35, ease: "power1.out" }, 0)
          .to(q(".i-circle"), { scale: 1.16, duration: 1.6, ease: "power2.inOut" }, 0)
          .fromTo(q(".i-svc-label"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, S - 0.1);

        SERVICES.forEach((_, i) => {
          const at = S + i * STEP;
          const item = q(`.i-svc[data-i="${i}"] > span`);
          const num = q(`.i-num[data-i="${i}"]`);
          tl!.fromTo([item, num], { yPercent: 110 }, { yPercent: 0, duration: 0.42 }, at);
          if (i < SERVICES.length - 1) {
            tl!.to([item, num], { yPercent: -110, duration: 0.28, ease: "power3.in" }, at + 0.42);
          }
        });

        tl.to(q(".i-progress"), { scaleX: 0.78, duration: end, ease: "none" }, 0);

        // Escena 3 · Propósito
        const last = q(`.i-svc[data-i="${SERVICES.length - 1}"] > span, .i-num[data-i="${SERVICES.length - 1}"]`);
        tl.to(last, { yPercent: -110, duration: 0.42, ease: "power3.in" }, end + 0.1)
          .to(q(".i-svc-label, .i-counter"), { opacity: 0, duration: 0.3, ease: "power1.out" }, end + 0.1)
          .to(q(".i-ring, .i-orbit, .i-leaf"), { opacity: 0, duration: 0.5, ease: "power1.out" }, end + 0.15);
        if (mobile) tl.to(q(".i-circle"), { scale: 1.6, opacity: 0, duration: 0.9, ease: "power2.inOut" }, end + 0.15);
        else tl.to(q(".i-circle"), { scale: cover, duration: 1.1, ease: "expo.inOut" }, end + 0.15);
        tl.fromTo(q(".i-verb > span"), { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.14 }, end + 0.4)
          .fromTo(q(".i-verb-rule"), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "expo.inOut" }, end + 0.55)
          .to(q(".i-progress"), { scaleX: 1, duration: 1.2, ease: "power2.inOut" }, end + 0.2);
      }

      // Escena 4 · Hero: el telón se retira con un borde orgánico.
      const at = late ? 0 : tl.duration() + 0.15;
      tl.to(q(".i-meta, .i-progress-track"), { opacity: 0, duration: 0.3, ease: "power1.out" }, at)
        .add(() => {
          window.dispatchEvent(new Event("intro:reveal"));
        }, at)
        .to(el, { clipPath: "ellipse(140% 0% at 50% 0%)", duration: 0.95, ease: "expo.inOut" }, at + 0.05);

      if (mobile) tl.timeScale(1.25);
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
      drift.forEach((t) => t.kill());
      tl?.kill();
      finish();
    };
  }, []);

  return (
    <div ref={root} className="intro" aria-hidden="true" style={{ clipPath: "ellipse(140% 150% at 50% 0%)" }}>
      {/* Círculo central que luego cubre la pantalla */}
      <div className="i-circle absolute inset-0 m-auto size-[64vmin] rounded-full bg-arena md:size-[46vmin]" style={{ transform: "scale(0)" }} />

      {/* Anillo trazado + órbita punteada */}
      <svg viewBox="0 0 600 600" className="pointer-events-none absolute left-1/2 top-1/2 size-[86vmin] -translate-x-1/2 -translate-y-1/2 md:size-[62vmin]" fill="none">
        <circle
          className="i-ring"
          cx="300"
          cy="300"
          r="286"
          pathLength={1}
          transform="rotate(-90 300 300)"
          style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
          stroke="#D98962"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <g className="i-orbit">
          <circle cx="300" cy="300" r="262" stroke="#A3B18A" strokeWidth="1" strokeDasharray="2 10" opacity="0.7" />
          <circle cx="300" cy="38" r="5" fill="#D98962" />
          <circle cx="527" cy="431" r="3.5" fill="#475747" />
        </g>
      </svg>

      <Leaf style={{ "--i": 0 } as CSSProperties} className="i-leaf absolute left-[16%] top-[22%] hidden w-7 text-salvia opacity-0 md:block" />
      <Leaf style={{ "--i": 1 } as CSSProperties} className="i-leaf absolute right-[18%] top-[26%] hidden w-5 rotate-45 text-naranja opacity-0 md:block" />
      <Leaf style={{ "--i": 2 } as CSSProperties} className="i-leaf absolute bottom-[22%] left-[24%] hidden w-4 -rotate-12 text-terracota opacity-0 md:block" />
      <Leaf style={{ "--i": 3 } as CSSProperties} className="i-leaf absolute bottom-[18%] right-[23%] hidden w-8 rotate-[160deg] text-bosque/70 opacity-0 md:block" />

      {/* Metadatos editoriales en las esquinas */}
      <p style={{ "--i": 0 } as CSSProperties} className="i-meta eyebrow absolute left-[clamp(1.25rem,4vw,3.5rem)] top-7 text-tierra opacity-0">
        {site.name}
      </p>
      <p style={{ "--i": 1 } as CSSProperties} className="i-meta eyebrow absolute right-[clamp(1.25rem,4vw,3.5rem)] top-7 hidden text-tierra opacity-0 sm:block">
        {site.matricula}
      </p>
      <p style={{ "--i": 2 } as CSSProperties} className="i-meta eyebrow absolute bottom-9 left-[clamp(1.25rem,4vw,3.5rem)] text-tierra opacity-0">
        {site.locality} · Presencial y online
      </p>
      <div style={{ "--i": 3 } as CSSProperties} className="i-meta i-counter eyebrow absolute bottom-9 right-[clamp(1.25rem,4vw,3.5rem)] hidden sm:flex items-center gap-2 text-tierra opacity-0">
        <span className="inline-grid overflow-hidden leading-[1.4] text-terracota-deep">
          {SERVICES.map((_, i) => (
            <span key={i} data-i={i} className="i-num col-start-1 row-start-1" style={{ transform: "translateY(110%)" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
          ))}
        </span>
        <span>/ {String(SERVICES.length).padStart(2, "0")}</span>
      </div>

      {/* Barra de progreso */}
      <div className="i-progress-track absolute inset-x-[clamp(1.25rem,4vw,3.5rem)] bottom-6 h-px bg-tierra/15">
        <div className="i-progress h-full origin-left bg-terracota" style={{ transform: "scaleX(0)" }} />
      </div>

      {/* Escena 1 · Nombre y profesión */}
      <div className="relative flex flex-col items-center px-6 text-center">
        <p className="i-name flex overflow-hidden pb-2 font-serif text-[clamp(3.2rem,12vw,8.5rem)] italic leading-none text-tinta">
          {NAME.split("").map((c, i) => (
            <span key={i} className="inline-block" style={{ transform: "translateY(115%)", "--i": i } as CSSProperties}>
              {c}
            </span>
          ))}
        </p>
        <p className="i-sub eyebrow mt-4 text-tierra opacity-0">Licenciada en Psicología · Psicopedagoga</p>
      </div>

      {/* Escena 2 · Servicios */}
      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center px-6 text-center">
        <p className="i-svc-label eyebrow mb-5 flex items-center gap-3 text-terracota-deep opacity-0">
          <span className="h-px w-8 bg-terracota" />
          Servicios
          <span className="h-px w-8 bg-terracota" />
        </p>
        <div className="grid w-full place-items-center">
          {SERVICES.map((s, i) => (
            <p
              key={s}
              data-i={i}
              className="i-svc col-start-1 row-start-1 max-w-[12ch] overflow-hidden pb-[0.12em] font-serif text-[clamp(2.4rem,8vw,5.6rem)] leading-[1.04] tracking-[-0.02em] text-tinta [text-wrap:balance] md:max-w-none"
            >
              <span className="block" style={{ transform: "translateY(110%)" }}>
                {i % 2 ? <em className="text-terracota-deep">{s}</em> : s}
              </span>
            </p>
          ))}
        </div>
      </div>

      {/* Escena 3 · Propósito */}
      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center px-6 text-center">
        <p className="flex flex-col items-center gap-x-[0.35em] font-serif text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.02] tracking-[-0.02em] text-tinta md:flex-row">
          {VERBS.map((v, i) => (
            <span key={v} className="i-verb w">
              <span className={i === 1 ? "italic text-terracota-deep" : undefined} style={{ transform: "translateY(115%)" }}>
                {v}
              </span>
            </span>
          ))}
        </p>
        <span className="i-verb-rule mt-7 block h-px w-24 origin-center bg-terracota" style={{ transform: "scaleX(0)" }} />
      </div>
    </div>
  );
}
