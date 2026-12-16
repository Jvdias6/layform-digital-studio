import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { About, Hero, Process, Services } from "@/components/site/sections-top";
import { Differentials, FinalCta, Footer, Portfolio } from "@/components/site/sections-bottom";
import { site } from "@/lib/site";

const title = "LAYFORM Digital Agency — Sites, landing pages e identidade visual";
const description =
  "A LAYFORM cria sites, landing pages, identidades visuais e soluções digitais para empresas e empreendedores. Design estratégico e tecnologia para transformar ideias em resultados.";

// No og:image here: hosting supplies the social preview for the home route.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: site.fullName,
          slogan: site.slogan,
          description,
          knowsAbout: ["Web Development", "Digital Strategy", "Digital Solutions"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Services />
        <Process />
        <Portfolio />
        <Differentials />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
