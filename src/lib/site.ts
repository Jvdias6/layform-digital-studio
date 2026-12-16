/**
 * Brand and contact details shown across the page.
 * The Instagram and e-mail values below are placeholders: replace them with the official ones.
 */
export const site = {
  name: "LAYFORM",
  fullName: "LAYFORM DIGITAL AGENCY",
  slogan: "Where ideas take shape.",
  /** Digits only, with country and area code, e.g. 5511999998888. */
  whatsappNumber: "5522997114722",
  whatsappDisplay: "(22) 99711-4722",
  whatsappMessage: "Olá, LAYFORM! Gostaria de conversar sobre um projeto.",
  instagramHandle: "@seu.instagram",
  instagramUrl: "https://www.instagram.com/",
  email: "contato@seudominio.com.br",
} as const;

export function whatsappUrl(number: string, message: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const whatsappHref = whatsappUrl(site.whatsappNumber, site.whatsappMessage);

export const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#processo", label: "Processo" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#contato", label: "Contato" },
] as const;
