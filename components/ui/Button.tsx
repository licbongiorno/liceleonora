import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "dark" | "ghost" | "light" | "outline-light";

const styles: Record<Variant, string> = {
  primary: "bg-terracota text-tinta hover:bg-bosque hover:text-marfil",
  dark: "bg-bosque text-marfil hover:bg-terracota hover:text-tinta",
  ghost: "border border-tierra/30 text-tinta hover:border-bosque hover:bg-bosque hover:text-marfil",
  light: "bg-marfil text-tinta hover:bg-terracota",
  "outline-light": "border border-marfil/40 text-marfil hover:bg-marfil hover:text-tinta",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: "up" | "right" | ReactNode;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

/**
 * Botón-enlace con elevación sutil, cambio de color y desplazamiento del icono.
 * El icono se desliza: sale por un lado y entra por el otro.
 */
export default function Button({
  href,
  children,
  variant = "primary",
  icon = "up",
  external,
  className = "",
  ariaLabel,
}: Props) {
  const Icon = icon === "up" ? ArrowUpRight : icon === "right" ? ArrowRight : null;
  const isExternal = external ?? /^https?:/.test(href);
  const cls = `group/btn relative inline-flex items-center gap-3 rounded-full py-3.5 pl-6 pr-3.5 text-[0.95rem] font-medium tracking-[0.01em] transition-[background-color,color,translate,scale,box-shadow,border-color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(47,41,37,.55)] active:translate-y-0 active:scale-[.98] ${styles[variant]} ${className}`;

  const iconEl = (
    <span className="relative grid size-8 place-items-center overflow-hidden rounded-full bg-current/10">
      {Icon ? (
        <>
          <Icon size={16} strokeWidth={1.8} className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-5 group-hover/btn:-translate-y-5" aria-hidden="true" />
          <Icon size={16} strokeWidth={1.8} className="absolute -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" aria-hidden="true" />
        </>
      ) : (
        <span className="transition-transform duration-500 group-hover/btn:scale-110">{icon}</span>
      )}
    </span>
  );

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel} data-cursor="link" data-magnetic>
        <span>{children}</span>
        {iconEl}
      </a>
    );
  }
  // Anclas internas: <a> nativo (el desplazamiento suave lo resuelve SmoothScroll).
  if (href.startsWith("#") || href.startsWith("/#")) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} data-cursor="link" data-magnetic>
        <span>{children}</span>
        {iconEl}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel} data-cursor="link" data-magnetic>
      <span>{children}</span>
      {iconEl}
    </Link>
  );
}
