import { site } from "@/lib/site";

type ChangeFrequency = "daily" | "weekly" | "monthly" | "yearly";

/** Páginas públicas do site. Toda página nova entra aqui (sitemap e llms.txt). */
export const pages = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/primeira-safra", priority: 0.9, changeFrequency: "weekly" },
  { path: "/para-restaurantes", priority: 0.6, changeFrequency: "monthly" },
  { path: "/diario", priority: 0.6, changeFrequency: "weekly" },
  { path: "/privacidade", priority: 0.2, changeFrequency: "yearly" },
  { path: "/trocas-e-devolucoes", priority: 0.2, changeFrequency: "yearly" },
] as const satisfies ReadonlyArray<{
  path: string;
  priority: number;
  changeFrequency: ChangeFrequency;
}>;

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

const ogImage = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: 'Rótulo do vinho Saurá ao lado da frase "Vinho do Cerrado, feito com calma."',
};

/** Open Graph de uma página. Toda página passa o próprio caminho. */
export function openGraphFor(path: string) {
  return {
    type: "website" as const,
    locale: "pt_BR",
    siteName: site.name,
    url: path,
    images: [ogImage],
  };
}

/** Serializa JSON-LD sem permitir que um "<" feche a tag script. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const wineryId = `${site.url}/#vinicola`;

/** A casa. Endereço só com estado e país até o João confirmar o resto. */
export function wineryJsonLd() {
  const sameAs = [site.instagram].filter((url): url is string => Boolean(url));
  return {
    "@context": "https://schema.org",
    "@type": "Winery",
    "@id": wineryId,
    name: site.name,
    url: site.url,
    description: site.description,
    logo: absoluteUrl(ogImage.url),
    address: { "@type": "PostalAddress", addressRegion: "GO", addressCountry: "BR" },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    inLanguage: "pt-BR",
    publisher: { "@id": wineryId },
  };
}

export function breadcrumbJsonLd(items: ReadonlyArray<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Evento do lançamento. Só existe quando a data exata estiver definida em `site.launchDate`. */
export function launchEventJsonLd(launchDate: string | null = site.launchDate) {
  if (!launchDate) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Lançamento da Primeira Safra",
    startDate: launchDate,
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "VirtualLocation", url: absoluteUrl("/primeira-safra") },
    organizer: { "@id": wineryId },
  };
}

/** Artigo do Diário (schema.org BlogPosting), assinado pela casa. */
export function blogPostingJsonLd(article: {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
}) {
  const url = absoluteUrl(`/diario/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#artigo`,
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: "pt-BR",
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(ogImage.url),
    author: { "@type": "Organization", name: article.author, url: site.url },
    publisher: { "@id": wineryId },
  };
}
