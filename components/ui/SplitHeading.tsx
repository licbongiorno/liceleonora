import { Fragment, type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = {
  as?: ElementType;
  text: string;
  className?: string;
  /** Palabras (sin puntuación) que se muestran en itálica de acento. */
  accent?: string[];
  accentClassName?: string;
  id?: string;
  /** Desactiva la animación de máscara (p. ej. dentro del hero, que tiene la suya). */
  reveal?: boolean;
  /** Entrada solo CSS al primer pintado (encabezados de primera pantalla). */
  enter?: boolean;
  children?: ReactNode;
};

/**
 * Título editorial dividido en palabras con máscara. El texto sigue siendo
 * un único nodo de lectura para lectores de pantalla y buscadores.
 */
export default function SplitHeading({
  as: Tag = "h2",
  text,
  className,
  accent = [],
  accentClassName = "italic text-terracota-deep",
  id,
  reveal = true,
  enter = false,
}: Props) {
  const words = text.split(" ");
  const norm = (w: string) => w.replace(/[.,;:¿?¡!]/g, "").toLowerCase();
  const accentSet = new Set(accent.map((a) => a.toLowerCase()));
  return (
    <Tag id={id} className={className} {...(enter ? { "data-enter": "heading" } : reveal ? { "data-reveal": "heading" } : {})}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w">
            <span
              className={accentSet.has(norm(w)) ? accentClassName : undefined}
              style={enter ? ({ "--i": i } as CSSProperties) : undefined}
            >
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
