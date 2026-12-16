import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site, whatsappHref } from "@/lib/site";
import { ButtonLink, DiagonalLights, Eyebrow, Reveal, Slogan } from "./primitives";
import { HeroArt } from "./HeroArt";

const container = "mx-auto max-w-7xl px-6 lg:px-10";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-blueprint mask-[radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]"
        aria-hidden="true"
      />
      <DiagonalLights className="-z-10" />
      <div
        className={`${container} grid min-h-svh items-center gap-10 pt-32 pb-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-6 lg:pt-28`}
      >
        <div className="min-w-0">
          <p className="flex animate-rise items-center gap-3 text-xs font-medium tracking-[0.24em] text-brand uppercase">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            {site.fullName}
          </p>
          <h1
            className="mt-7 animate-rise text-[2.6rem] leading-[1.05] font-bold sm:text-6xl lg:text-[4.4rem]"
            style={{ animationDelay: "90ms" }}
          >
            Seu negócio merece uma presença digital{" "}
            <span className="text-brand">à altura.</span>
          </h1>
          <p
            className="mt-7 max-w-xl animate-rise text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "180ms" }}
          >
            Criamos experiências digitais que conectam marcas, pessoas e oportunidades. Design
            estratégico e tecnologia para transformar ideias em resultados.
          </p>
          <div
            className="mt-10 flex animate-rise flex-col gap-3 sm:flex-row sm:gap-4"
            style={{ animationDelay: "270ms" }}
          >
            <ButtonLink href="#servicos">
              Conheça nossos serviços
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </ButtonLink>
            <ButtonLink href={whatsappHref} variant="outline" external>
              Vamos conversar
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </ButtonLink>
          </div>
          <p
            className="mt-14 animate-rise border-l border-primary pl-4 font-display text-lg font-medium text-foreground"
            style={{ animationDelay: "360ms" }}
          >
            <Slogan text={site.slogan} />
          </p>
        </div>

        <div
          className="relative mx-auto w-full max-w-md animate-rise lg:max-w-none"
          style={{ animationDelay: "200ms" }}
        >
          <div
            className="absolute top-1/2 left-1/2 -z-10 size-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl"
            aria-hidden="true"
          />
          <HeroArt className="h-auto w-full" />
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="sobre" className="surface-light">
      <div className={`${container} py-24 lg:py-36`}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <Eyebrow index="01">Sobre a LAYFORM</Eyebrow>
            <h2 className="mt-7 text-4xl leading-[1.1] font-bold sm:text-5xl lg:text-[3.5rem]">
              Mais do que presença digital.{" "}
              <span className="text-muted-foreground">Construímos possibilidades.</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5 lg:pt-14">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Acreditamos que toda grande ideia merece uma execução à altura. Unimos criatividade,
              estratégia e tecnologia para desenvolver soluções digitais que fortalecem marcas e
              aproximam negócios de seus clientes.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <dl className="mt-20 grid border-t border-border sm:grid-cols-3">
            {[
              ["Criatividade", "Ideias com forma, intenção e personalidade."],
              ["Estratégia", "Cada decisão de design a serviço do negócio."],
              ["Tecnologia", "Estrutura sólida para crescer com segurança."],
            ].map(([term, desc], i) => (
              <div
                key={term}
                className="border-b border-border py-8 sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0 sm:first:pl-0"
              >
                <dt className="flex items-baseline gap-3 font-display text-xl font-semibold">
                  <span className="text-xs font-medium text-brand tabular-nums">0{i + 1}</span>
                  {term}
                </dt>
                <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

const glyph = "size-12 stroke-brand transition-transform duration-500 group-hover:-translate-y-1";

const services = [
  {
    title: "Web Development",
    text: "Criação de landing pages, sites institucionais e experiências digitais responsivas.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" strokeWidth="1.5" className={glyph} aria-hidden="true">
        <rect x="4" y="8" width="40" height="32" rx="3" />
        <path d="M4 16h40M19 24l-5 5 5 5M29 24l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Digital Strategy",
    text: "Estratégias para posicionamento digital, presença online e fortalecimento de marcas.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" strokeWidth="1.5" className={glyph} aria-hidden="true">
        <circle cx="24" cy="24" r="19" strokeDasharray="3 5" />
        <circle cx="24" cy="24" r="10" />
        <path d="M24 24 41 7M41 7h-8M41 7v8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Digital Solutions",
    text: "Soluções digitais personalizadas para otimizar processos e atender necessidades específicas.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" strokeWidth="1.5" className={glyph} aria-hidden="true">
        <rect x="5" y="5" width="15" height="15" rx="2" />
        <rect x="28" y="28" width="15" height="15" rx="2" />
        <circle cx="35.5" cy="12.5" r="7.5" />
        <path d="M12.5 20v10a5.5 5.5 0 0 0 5.5 5.5H28M20 12.5h8" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative">
      <div className={`${container} py-24 lg:py-36`}>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow index="02">Serviços</Eyebrow>
            <h2 className="mt-7 max-w-2xl text-4xl leading-[1.1] font-bold sm:text-5xl">
              Estrutura, design e tecnologia em um só lugar.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Três frentes que se complementam para dar forma à presença digital do seu negócio.
          </p>
        </Reveal>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="group relative bg-background">
              <article className="relative h-full p-8 transition-colors duration-500 group-hover:bg-surface sm:p-10">
                <span
                  className="absolute top-0 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between">
                  {s.icon}
                  <span className="text-xs font-medium tracking-[0.2em] text-muted-foreground tabular-nums">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-12 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

const steps = [
  ["Discovery", "Entendemos o negócio, seus objetivos e necessidades."],
  ["Strategy", "Estruturamos a solução e definimos a direção do projeto."],
  ["Development", "Desenvolvemos e refinamos a solução."],
  ["Delivery", "Entregamos o projeto pronto para entrar em operação."],
] as const;

export function Process() {
  return (
    <section id="processo" className="surface-light">
      <div className={`${container} py-24 lg:py-36`}>
        <Reveal>
          <Eyebrow index="03">Nosso processo</Eyebrow>
          <h2 className="mt-7 text-4xl leading-[1.1] font-bold sm:text-5xl lg:text-[3.5rem]">
            Da ideia à execução.
          </h2>
        </Reveal>

        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-0">
          {steps.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={i * 110} className="group relative lg:pr-8">
              <div className="flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border font-display text-sm font-semibold transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  0{i + 1}
                </span>
                <span className="h-px flex-1 bg-border" aria-hidden="true" />
              </div>
              <h3 className="mt-8 text-2xl font-semibold">{title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
