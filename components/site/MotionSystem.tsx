"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Lenguaje de movimiento global, declarado con atributos data-*.
 * Se monta al final de cada página (no en el layout) para inicializarse en
 * la misma hidratación que el contenido que anima.
 *
 *
 *  data-reveal="heading"  títulos con máscara palabra por palabra
 *  data-reveal="text"     párrafos: opacidad + desplazamiento
 *  data-reveal="fade"     solo opacidad
 *  data-reveal="image"    contenedor de imagen: aparición + escala del <img>
 *  data-reveal="stagger"  hijos escalonados (tarjetas, listas)
 *  data-delay="0.2"       retraso opcional
 *  data-parallax="0.15"   parallax moderado (fracción de 100px)
 *  data-draw              trazos SVG que se dibujan al entrar
 *  data-count="12"        contador numérico
 *  data-magnetic          el elemento sigue levemente al puntero (solo puntero fino)
 *  data-tilt              tarjeta con inclinación 3D según el puntero (solo puntero fino)
 */
export default function MotionSystem() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("anim-ready");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const k = mobile ? 0.5 : 1;

    let ctx: gsap.Context | undefined;
    const cleanups: (() => void)[] = [];
    let cancelled = false;

    const init = () => {
      if (cancelled || ctx) return;
      ctx = gsap.context(() => {
        const delayOf = (el: Element) => parseFloat((el as HTMLElement).dataset.delay || "0");

        gsap.utils.toArray<HTMLElement>('[data-reveal="heading"]').forEach((el) => {
          gsap.fromTo(
            el.querySelectorAll(".w > span"),
            { yPercent: 112, y: 0 },
            {
              yPercent: 0,
              duration: 1.25,
              ease: "expo.out",
              stagger: 0.055,
              delay: delayOf(el),
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="text"]').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: "power3.out",
              delay: delayOf(el) + 0.1,
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 1.6,
              ease: "power2.out",
              delay: delayOf(el),
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="image"]').forEach((el) => {
          const img = el.querySelector("img");
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true }, delay: delayOf(el) });
          tl.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.3, ease: "power3.out" })
            .fromTo(el, { clipPath: "inset(22% 6% 0% 6%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.out", clearProps: "clipPath" }, 0);
          if (img) tl.fromTo(img, { scale: 1.16 }, { scale: 1, duration: 2, ease: "expo.out" }, 0);
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
          gsap.fromTo(
            el.children,
            { opacity: 0, y: 38 },
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: "power3.out",
              stagger: 0.12,
              delay: delayOf(el),
              scrollTrigger: { trigger: el, start: "top 86%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const s = parseFloat(el.dataset.parallax || "0.15") * 100 * k;
          gsap.fromTo(
            el,
            { y: -s },
            {
              y: s,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        // Trazos SVG, agrupados por su <svg> para dibujarse en secuencia.
        const svgs = new Set<SVGSVGElement>();
        document.querySelectorAll<SVGGeometryElement>("[data-draw]").forEach((p) => {
          if (p.closest("[data-draw-manual]")) return;
          if (p.ownerSVGElement) svgs.add(p.ownerSVGElement);
        });
        svgs.forEach((svg) => {
          const paths = Array.from(svg.querySelectorAll<SVGGeometryElement>("[data-draw]"));
          // Los trazos usan pathLength="1": no hace falta medirlos.
          gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
          const scrub = svg.hasAttribute("data-draw-scrub");
          gsap.to(paths, {
            strokeDashoffset: 0,
            duration: 2.2,
            ease: scrub ? "none" : "power2.inOut",
            stagger: scrub ? 0 : 0.14,
            scrollTrigger: scrub
              ? { trigger: svg, start: "top 85%", end: "bottom 40%", scrub: 0.6 }
              : { trigger: svg, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const to = parseInt(el.dataset.count || "0", 10);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: to,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(obj.v));
            },
          });
        });
      });

      // Microinteracciones con el puntero (escritorio).
      if (window.matchMedia("(pointer: fine)").matches) {
        const off: (() => void)[] = [];
        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
          const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
          const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            x((e.clientX - (r.left + r.width / 2)) * 0.25);
            y((e.clientY - (r.top + r.height / 2)) * 0.35);
          };
          const leave = () => {
            x(0);
            y(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          off.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
            gsap.set(el, { clearProps: "transform" });
          });
        });
        document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
          gsap.set(el, { transformPerspective: 900 });
          const rx = gsap.quickTo(el, "rotationX", { duration: 0.8, ease: "power3.out" });
          const ry = gsap.quickTo(el, "rotationY", { duration: 0.8, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 8);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          off.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });
        cleanups.push(...off);
      }

      document.fonts?.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    };

    // Mientras corre la intro (solo home, primera visita), el contenido de
    // abajo no se ve: se prepara recién cuando el hero aparece, en un momento
    // libre del hilo principal, para no competir con la animación de entrada.
    let idle = 0;
    const schedule = () => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(init, { timeout: 700 })
        : window.setTimeout(init, 120);
    };
    if (root.dataset.intro === "done") init();
    else {
      window.addEventListener("intro:reveal", schedule, { once: true });
      window.addEventListener("intro:done", init, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("intro:reveal", schedule);
      window.removeEventListener("intro:done", init);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
      cleanups.forEach((fn) => fn());
      ctx?.revert();
    };
  }, []);

  return null;
}
