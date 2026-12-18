"use client";

import { Fragment, useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import { Branch } from "@/components/ui/Icons";
import { images, site } from "@/lib/site";

const TITLE = "Un espacio para escuchar, comprender y acompañar.";
const ACCENT = new Set(["escuchar,", "acompañar."]);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    gsap.registerPlugin(ScrollTrigger);

    const q = gsap.utils.selector(el);
    let played = false;
    const ctx = gsap.context(() => {});

    const play = () => {
      if (played) return;
      played = true;
      ctx.add(() => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo(q("[data-hero-word] > span"), { yPercent: 112, y: 0 }, { yPercent: 0, y: 0, duration: 1.3, stagger: 0.06 }, 0)
          .fromTo(q(".h-photo img"), { scale: 1.14 }, { scale: 1, duration: 2.2 }, 0)
          .fromTo(q(".h-shape"), { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.8, stagger: 0.12 }, 0.05)
          .fromTo(q("[data-hero-fade]"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: "power3.out" }, 0.35)
          .to(q(".h-branch [data-draw]"), { strokeDashoffset: 0, duration: 2.4, stagger: 0.12, ease: "power2.inOut" }, 0.3);

        // Sello circular que gira con el scroll (no es una animación infinita).
        gsap.to(q(".h-seal"), {
          rotate: 220,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.8 },
        });
        // La foto se desplaza levemente más lento que el contenido.
        gsap.to(q(".h-photo"), {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      });

      // Parallax sutil con el puntero (solo escritorio).
      if (window.matchMedia("(pointer: fine)").matches) {
        const layers = q("[data-depth]") as HTMLElement[];
        const setters = layers.map((l) => ({
          x: gsap.quickTo(l, "x", { duration: 1.2, ease: "power3.out" }),
          y: gsap.quickTo(l, "y", { duration: 1.2, ease: "power3.out" }),
          d: parseFloat(l.dataset.depth || "10"),
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          setters.forEach((s) => {
            s.x(nx * s.d);
            s.y(ny * s.d);
          });
        };
        el.addEventListener("pointermove", onMove);
        ctx.add(() => () => el.removeEventListener("pointermove", onMove));
      }
    };

    if (html.dataset.intro === "done") play();
    const onReveal = () => play();
    window.addEventListener("intro:reveal", onReveal);
    window.addEventListener("intro:done", onReveal);

    return () => {
      window.removeEventListener("intro:reveal", onReveal);
      window.removeEventListener("intro:done", onReveal);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative overflow-hidden pb-12 pt-[calc(var(--header-h)+1.75rem)] md:pb-24 lg:min-h-[100svh] lg:pt-[calc(var(--header-h)+3.5rem)]">
      {/* Fondo: formas orgánicas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div data-depth="-14" className="absolute -left-40 top-1/3 size-[30rem] rounded-full bg-arena/60" />
        <div data-depth="10" className="absolute right-[-12rem] top-[-10rem] hidden size-[36rem] rounded-full border border-terracota/20 lg:block" />
      </div>

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-7 lg:pr-6">
          <h1 id="hero-title">
            <span data-hero-fade className="eyebrow mb-7 flex items-center gap-3 text-terracota-deep">
              <span aria-hidden="true" className="h-px w-10 bg-terracota" />
              Psicóloga y Psicopedagoga en Necochea
            </span>{" "}
            <span className="block font-serif text-display tracking-[-0.02em] text-tinta">
              {TITLE.split(" ").map((w, i, arr) => (
                <Fragment key={i}>
                  <span data-hero-word className="w">
                    <span className={ACCENT.has(w) ? "italic text-terracota-deep" : undefined}>{w}</span>
                  </span>
                  {i < arr.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>
          </h1>

          <p data-hero-fade className="mt-8 max-w-[34ch] text-lead text-tierra">
            Psicología y orientación para transitar los distintos momentos de la vida.
          </p>

          <div data-hero-fade className="mt-10 flex flex-col gap-1 border-l border-terracota/50 pl-5">
            <p className="font-serif text-xl text-tinta">{site.name}</p>
            <p className="text-[0.95rem] text-tierra">Licenciada en Psicología | Psicopedagoga</p>
            <p className="mt-1 flex items-center gap-1.5 text-[0.9rem] text-tierra">
              <MapPin size={15} strokeWidth={1.6} aria-hidden="true" className="text-terracota-deep" />
              Necochea · Atención presencial y online
            </p>
          </div>

          <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="#contacto" variant="dark">
              Solicitar una consulta
            </Button>
            <Button href="#sobre-mi" variant="ghost" icon="right">
              Conocer mi trabajo
            </Button>
          </div>
        </div>

        {/* Composición visual */}
        <div className="relative mx-auto w-full max-w-[30rem] lg:col-span-5 lg:max-w-none">
          <div data-depth="18" className="h-shape absolute -left-6 top-6 aspect-square w-[62%] rounded-full bg-terracota/85 md:-left-12" aria-hidden="true" />
          <div data-depth="-12" className="h-shape absolute -right-3 bottom-10 aspect-square w-[30%] rounded-full bg-salvia" aria-hidden="true" />
          <div data-depth="8" data-draw-manual className="h-branch absolute -left-10 bottom-[-1.5rem] z-20 w-24 text-bosque md:-left-16 md:w-32" aria-hidden="true">
            <Branch draw />
          </div>

          <div className="h-photo arch relative z-10 ml-auto aspect-[4/5.4] w-[84%] overflow-hidden bg-arena shadow-[0_40px_80px_-50px_rgba(47,41,37,.6)]">
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 34vw, (min-width: 640px) 25rem, 80vw"
              className="object-cover object-[62%_30%] [filter:sepia(.08)_contrast(1.02)]"
            />
          </div>

          {/* Sello circular */}
          <div data-depth="-6" className="absolute -bottom-8 left-[4%] z-30 md:left-[-2%]" aria-hidden="true">
            <div className="grid size-28 place-items-center rounded-full bg-marfil shadow-[0_10px_30px_-18px_rgba(47,41,37,.5)] md:size-32">
              <svg viewBox="0 0 120 120" className="h-seal absolute size-28 md:size-32">
                <defs>
                  <path id="seal-path" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
                </defs>
                <text className="fill-tierra font-sans text-[9.5px] uppercase tracking-[0.28em]">
                  <textPath href="#seal-path">Presencial · Online · Necochea ·</textPath>
                </text>
              </svg>
              <span className="font-serif text-2xl italic text-terracota-deep">E</span>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#sobre-mi"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.7rem] uppercase tracking-[0.25em] text-tierra lg:flex"
        aria-label="Desplazá hasta Sobre mí"
      >
        <span>Desplazá</span>
        <span className="relative h-10 w-px overflow-hidden bg-tierra/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-terracota" />
        </span>
      </a>
    </section>
  );
}
