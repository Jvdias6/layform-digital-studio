import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const markPaths = [
  "M30.6 0V16L11.6 35V62H0V32Z",
  "M39.8 18H71.8L60.8 30H42.6L18.2 54.4V39.8Z",
  "M43.8 37.2H66.2L55.2 49H46.3L33.3 62H18.8Z",
];

/** The LAYFORM symbol. `outline` draws it as a thin stroke instead of the blue fill. */
export function LogoMark({ className, outline = false }: { className?: string; outline?: boolean }) {
  const id = useId();
  return (
    <svg viewBox="-1 -1 74 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="var(--brand)" />
          <stop offset="1" stopColor="var(--primary)" />
        </linearGradient>
      </defs>
      {markPaths.map((d) => (
        <path
          key={d}
          d={d}
          strokeLinejoin="round"
          {...(outline
            ? { fill: "none", stroke: "currentColor", strokeWidth: 0.4 }
            : { fill: `url(#${id})`, stroke: `url(#${id})`, strokeWidth: 1.2 })}
        />
      ))}
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className="h-9 w-auto shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.15rem] font-semibold tracking-[0.14em]">LAYFORM</span>
        <span className="mt-1.5 text-[0.5rem] font-medium tracking-[0.42em] text-muted-foreground">
          DIGITAL AGENCY
        </span>
      </span>
    </span>
  );
}

/** "Where ideas take shape." with the last word in the brand blue, as in the brand board. */
export function Slogan({ text }: { text: string }) {
  const cut = text.lastIndexOf(" ");
  return (
    <>
      {text.slice(0, cut)} <span className="font-bold text-brand">{text.slice(cut + 1)}</span>
    </>
  );
}

/** Angled light lines from the brand board, for dark sections. */
export function DiagonalLights({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
          <stop offset="0.5" stopColor="var(--brand)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <path d="M1440 420 1160 800H1440Z" fill={`url(#${id}w)`} />
      <g stroke={`url(#${id})`} strokeWidth="1.25">
        <path d="M-40 330 230 -20" />
        <path d="M1090 800 1500 245" />
        <path d="M1130 250 1330 -20" />
      </g>
      <g stroke={`url(#${id})`} strokeWidth="0.75" opacity="0.6">
        <path d="M-40 520 380 -20" />
        <path d="M1240 800 1500 450" />
      </g>
    </svg>
  );
}

export function Eyebrow({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-medium tracking-[0.24em] text-brand uppercase">
      <span className="tabular-nums">{index}</span>
      <span className="h-px w-8 bg-brand/60" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

/** Fades the element up when it scrolls into view (observer lives in the page). */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return (
    <Tag data-reveal="" className={className} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

const buttonBase =
  "group inline-flex h-13 items-center justify-center gap-2.5 rounded-full px-7 text-sm font-semibold tracking-wide transition-all duration-300 active:scale-[0.98]";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        buttonBase,
        variant === "primary"
          ? "bg-primary text-primary-foreground hover:-translate-y-0.5 hover:shadow-glow"
          : "border border-foreground/20 text-foreground hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10",
        className,
      )}
    >
      {children}
    </a>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34ZM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <path d="M17.4 6.6h.01" />
    </svg>
  );
}
