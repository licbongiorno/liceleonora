"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor acompañante (solo escritorio con puntero fino). No reemplaza al
 * cursor nativo: es un anillo suave que sigue al puntero y se expande sobre
 * elementos interactivos.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ring.current;
    if (!el) return;

    let x = -100,
      y = -100,
      tx = -100,
      ty = -100,
      s = 1,
      ts = 1,
      raf = 0,
      visible = false;

    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      s += (ts - s) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${s})`;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1 || Math.abs(ts - s) > 0.01) {
        raf = requestAnimationFrame(loop);
      } else raf = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        x = tx;
        y = ty;
        el.style.opacity = "1";
      }
      const t = e.target as Element | null;
      const interactive = t?.closest?.("a, button, [data-cursor], input, select, textarea, summary, label");
      ts = interactive ? 1.9 : 1;
      el.dataset.active = interactive ? "true" : "false";
      kick();
    };
    const onLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };
    const onDown = () => {
      ts = ts * 0.8;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="cursor-ring pointer-events-none fixed left-0 top-0 z-[110] size-8 rounded-full border border-terracota/70 opacity-0 transition-[opacity,background-color,border-color] duration-300 data-[active=true]:border-transparent data-[active=true]:bg-terracota/15"
    />
  );
}
