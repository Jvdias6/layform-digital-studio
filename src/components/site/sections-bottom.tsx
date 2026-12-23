import type { ReactNode } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { navLinks, site, whatsappHref } from "@/lib/site";
import {
  ButtonLink,
  DiagonalLights,
  Eyebrow,
  InstagramIcon,
  Logo,
  Reveal,
  Slogan,
  WhatsAppIcon,
} from "./primitives";

const container = "mx-auto max-w-7xl px-6 lg:px-10";

function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-x-8 top-10 bottom-0 overflow-hidden rounded-t-xl border border-b-0 border-border bg-background transition-transform duration-700 group-hover:-translate-y-2">
      <div className="flex h-7 items-center gap-1.5 border-b border-border px-3">
        <span className="size-1.5 rounded-full bg-foreground/25" />
        <span className="size-1.5 rounded-full bg-foreground/25" />
        <span className="size-1.5 rounded-full bg-foreground/25" />
      </div>
      {children}
    </div>
  );
}

const projects = [
  {
    type: "Aurora Odontologia",
    note: "Landing page comercial conceitual para clínica odontológica.",
    art: (
      <BrowserFrame>
        <div aria-hidden="true">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div>
              <p className="font-display text-[0.65rem] font-semibold tracking-[0.2em]">AURORA</p>
              <p className="mt-1 text-[0.35rem] tracking-[0.24em] text-muted-foreground">
                ODONTOLOGIA
              </p>
            </div>
            <div className="flex gap-2">
              <div className="h-1.5 w-6 rounded-full bg-foreground/25" />
              <div className="h-1.5 w-6 rounded-full bg-foreground/25" />
              <div className="h-1.5 w-8 rounded-full bg-primary" />
            </div>
          </div>
          <div className="relative overflow-hidden p-5">
            <div className="absolute top-2 right-5 size-24 rounded-full border border-primary/30" />
            <div className="absolute top-6 right-9 size-16 rounded-full bg-primary/15" />
            <div className="relative w-3/5">
              <div className="h-1.5 w-10 rounded-full bg-primary" />
              <p className="mt-4 font-display text-lg leading-tight font-semibold">
                Seu sorriso,
                <br />
                nossa inspiração.
              </p>
              <div className="mt-3 h-1.5 w-full rounded-full bg-foreground/20" />
              <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-foreground/20" />
              <div className="mt-4 flex h-6 w-24 items-center justify-center rounded-full bg-primary text-[0.4rem] font-semibold text-primary-foreground">
                Agendar avaliação
              </div>
            </div>
          </div>
        </div>
      </BrowserFrame>
    ),
  },
  {
    type: "Site institucional",
    note: "Estudo de estrutura e navegação para empresa de serviços.",
    art: (
      <BrowserFrame>
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="h-2 w-12 rounded-full bg-foreground/80" />
          <div className="flex gap-2">
            <div className="h-1.5 w-6 rounded-full bg-foreground/25" />
            <div className="h-1.5 w-6 rounded-full bg-foreground/25" />
            <div className="h-1.5 w-6 rounded-full bg-primary" />
          </div>
        </div>
        <div className="grid grid-cols-5 gap-3 p-5">
          <div className="col-span-3">
            <div className="h-3 w-full rounded-sm bg-foreground/80" />
            <div className="mt-2 h-3 w-2/3 rounded-sm bg-foreground/80" />
            <div className="mt-4 h-1.5 w-full rounded-full bg-foreground/20" />
            <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-foreground/20" />
          </div>
          <div className="col-span-2 h-20 rounded-md bg-primary/25" />
          <div className="col-span-5 mt-2 grid grid-cols-4 gap-2">
            <div className="h-10 rounded-md bg-foreground/8" />
            <div className="h-10 rounded-md bg-foreground/8" />
            <div className="h-10 rounded-md bg-foreground/8" />
            <div className="h-10 rounded-md bg-foreground/8" />
          </div>
        </div>
      </BrowserFrame>
    ),
  },
  {
    type: "Identidade visual",
    note: "Estudo de marca: símbolo, paleta e tipografia.",
    art: (
      <div className="absolute inset-8 grid grid-cols-2 gap-3 transition-transform duration-700 group-hover:-translate-y-2">
        <div className="row-span-2 flex items-center justify-center rounded-xl border border-border bg-background">
          <svg viewBox="0 0 64 64" className="size-20" aria-hidden="true">
            <circle cx="26" cy="32" r="18" className="fill-none stroke-foreground/70" strokeWidth="1.5" />
            <circle cx="40" cy="32" r="12" className="fill-primary" />
          </svg>
        </div>
        <div className="flex items-end rounded-xl border border-border bg-background p-4">
          <span className="font-display text-4xl leading-none font-bold">Aa</span>
        </div>
        <div className="grid grid-cols-4 overflow-hidden rounded-xl border border-border">
          <div className="bg-background" />
          <div className="bg-primary" />
          <div className="bg-muted-foreground" />
          <div className="bg-foreground" />
        </div>
      </div>
    ),
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="relative">
      <div className={`${container} py-24 lg:py-36`}>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow index="04">Portfólio</Eyebrow>
            <h2 className="mt-7 text-4xl leading-[1.1] font-bold sm:text-5xl lg:text-[3.5rem]">
              Ideias que ganham forma.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Os projetos abaixo são conceituais: demonstrações criadas pela LAYFORM para ilustrar
            nossa forma de trabalhar, sem vínculo com clientes reais.
          </p>
        </Reveal>

        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.type} delay={i * 100}>
              <article className="group h-full overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-500 hover:border-primary/60">
                <div className="relative aspect-4/3 overflow-hidden border-b border-border bg-blueprint bg-size-[36px_36px]">
                  {p.art}
                  <span className="absolute top-3 left-3 rounded-full border border-border bg-background/90 px-3 py-1 text-[0.65rem] font-medium tracking-[0.16em] text-brand uppercase">
                    Demonstração
                  </span>
                </div>
                <div className="p-7">
                  <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Projeto conceitual · 0{i + 1}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold">{p.type}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.note}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

const reasons = [
  ["Soluções personalizadas", "Cada projeto nasce do contexto do seu negócio, não de um modelo pronto."],
  [
    "Design orientado à experiência do usuário",
    "Interfaces claras, pensadas para quem vai usar e para o caminho até a conversão.",
  ],
  [
    "Tecnologia aplicada às necessidades do negócio",
    "Escolhas técnicas feitas para resolver problemas reais, com desempenho e estabilidade.",
  ],
  [
    "Comunicação próxima e acompanhamento do projeto",
    "Você acompanha cada etapa, com clareza sobre o que está sendo feito e por quê.",
  ],
] as const;

export function Differentials() {
  return (
    <section id="diferenciais" className="surface-light">
      <div className={`${container} grid gap-14 py-24 lg:grid-cols-12 lg:gap-10 lg:py-36`}>
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Eyebrow index="05">Diferenciais</Eyebrow>
            <h2 className="mt-7 text-4xl leading-[1.1] font-bold sm:text-5xl">
              Por que construir com a LAYFORM?
            </h2>
          </div>
        </Reveal>
        <ul className="border-t border-border lg:col-span-7">
          {reasons.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={i * 80} className="group border-b border-border">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 py-9 sm:gap-10">
                <span className="pt-1 font-display text-sm font-semibold text-brand tabular-nums">
                  0{i + 1}
                </span>
                <div className="min-w-0 transition-transform duration-500 group-hover:translate-x-1.5">
                  <h3 className="text-xl font-semibold sm:text-2xl">{title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-titulo" className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-blueprint mask-[radial-gradient(ellipse_at_center,black,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="absolute top-full left-1/2 -z-10 size-160 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-3xl"
        aria-hidden="true"
      />
      <DiagonalLights className="-z-10" />
      <Reveal className={`${container} py-28 text-center lg:py-44`}>
        <h2
          id="cta-titulo"
          className="mx-auto max-w-4xl text-4xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl"
        >
          Sua próxima ideia pode <span className="text-brand">começar aqui.</span>
        </h2>
        <p className="mx-auto mt-7 max-w-xl text-lg text-muted-foreground">
          Vamos transformar seu projeto em uma experiência digital?
        </p>
        <ButtonLink href={whatsappHref} external className="mt-11 h-14 px-9 text-base">
          Comece seu projeto
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </ButtonLink>
      </Reveal>
    </section>
  );
}

const contactRow =
  "group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-5 transition-colors hover:border-primary";

export function Footer() {
  return (
    <footer id="contato" className="border-t border-border">
      <div className={`${container} py-20 lg:py-24`}>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-7 font-display text-2xl leading-snug font-medium sm:text-3xl">
              <Slogan text={site.slogan} />
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex h-13 items-center gap-3 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
            >
              <WhatsAppIcon className="size-5" />
              Falar pelo WhatsApp
            </a>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-xs font-medium tracking-[0.24em] text-muted-foreground uppercase">
              Contato
            </h2>
            <ul className="mt-3">
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={contactRow}>
                  <WhatsAppIcon className="size-4 text-brand" />
                  <span className="truncate">
                    <span className="sr-only">WhatsApp: </span>
                    {site.whatsappDisplay}
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={contactRow}>
                  <InstagramIcon className="size-4 text-brand" />
                  <span className="truncate">
                    <span className="sr-only">Instagram: </span>
                    {site.instagramHandle}
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={contactRow}>
                  <Mail className="size-4 text-brand" aria-hidden="true" />
                  <span className="truncate">
                    <span className="sr-only">E-mail: </span>
                    {site.email}
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Rodapé" className="lg:col-span-3 lg:pl-8">
            <h2 className="text-xs font-medium tracking-[0.24em] text-muted-foreground uppercase">
              Navegação
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-border pt-8 text-xs tracking-[0.18em] text-muted-foreground uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.fullName}</p>
          <p>{site.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
