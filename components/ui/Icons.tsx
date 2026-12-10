import type { CSSProperties, SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

export function InstagramIcon({ size = 20, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 20, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.89.9-2.99-.2-.31a8.17 8.17 0 1 1 6.85 3.74Zm4.5-6.12c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.43l-.76-1.83c-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.76 2.76 0 0 0-.86 2.05 4.8 4.8 0 0 0 1 2.55 10.96 10.96 0 0 0 4.2 3.7c1.56.68 2.17.73 2.95.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

/** Rama botánica de línea fina, dibujable con stroke-dashoffset. */
export function Branch({ className, draw = false }: { className?: string; draw?: boolean }) {
  const d = draw ? { "data-draw": "", pathLength: 1 } : {};
  return (
    <svg viewBox="0 0 160 320" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" className={className} aria-hidden="true">
      <path {...d} d="M80 316C78 250 84 180 76 118 70 70 82 36 96 6" />
      <path {...d} d="M78 250c-22-6-44-24-52-50 26 2 46 20 52 50Z" />
      <path {...d} d="M80 214c20-10 42-30 46-58-24 6-42 28-46 58Z" />
      <path {...d} d="M77 170c-20-4-40-20-48-42 24 0 42 18 48 42Z" />
      <path {...d} d="M78 128c18-8 34-26 38-48-20 6-34 24-38 48Z" />
      <path {...d} d="M84 74c-14-2-28-14-32-30 16 0 28 12 32 30Z" />
      <path {...d} d="M90 40c10-6 20-18 22-32-12 4-20 16-22 32Z" />
    </svg>
  );
}

/** Hoja simple para elementos flotantes. */
export function Leaf({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 60 100" className={className} style={style} aria-hidden="true">
      <path d="M30 98C10 74 4 44 30 2c26 42 20 72 0 96Z" fill="currentColor" />
      <path d="M30 96V14" stroke="rgba(255,255,255,.45)" strokeWidth="1" fill="none" />
    </svg>
  );
}
