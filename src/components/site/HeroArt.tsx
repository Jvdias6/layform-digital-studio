import { LogoMark } from "./primitives";

/** The LAYFORM symbol built up from offset outline layers, over construction guides. */
export function HeroArt({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="relative mx-auto aspect-square w-full">
        <svg viewBox="0 0 520 520" fill="none" className="absolute inset-0 size-full">
          <circle cx="260" cy="260" r="250" className="stroke-foreground/8" />
          <circle cx="260" cy="260" r="186" className="stroke-foreground/6" strokeDasharray="2 8" />
          <path d="M60 470 470 60" className="stroke-primary/40" />
          <path d="M20 400 400 20" className="stroke-foreground/10" />
          <path d="M120 500 500 120" className="stroke-foreground/10" />
          <path d="M396 96h48M420 72v48" className="stroke-foreground/50" />
          <g className="fill-brand">
            <circle cx="60" cy="470" r="3.5" />
            <circle cx="470" cy="60" r="3.5" />
          </g>
        </svg>
        <div className="absolute inset-[19%]">
          <LogoMark
            outline
            className="absolute inset-0 size-full translate-x-[14%] translate-y-[12%] animate-float text-foreground/25 [animation-delay:-4s]"
          />
          <LogoMark
            outline
            className="absolute inset-0 size-full translate-x-[7%] translate-y-[6%] animate-float text-brand/60 [animation-delay:-2s]"
          />
          <LogoMark className="absolute inset-0 size-full animate-float drop-shadow-[0_24px_48px_color-mix(in_oklab,var(--primary)_55%,transparent)]" />
        </div>
      </div>
    </div>
  );
}
