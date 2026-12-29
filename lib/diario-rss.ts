import type { Article } from "@/lib/content/diario";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Feed RSS 2.0 do Diário, do artigo mais novo para o mais antigo. */
export function diarioRss(articles: readonly Article[]): string {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  const items = sorted
    .map((article) => {
      const url = absoluteUrl(`/diario/${article.slug}`);
      return [
        "<item>",
        `<title>${escapeXml(article.title)}</title>`,
        `<link>${url}</link>`,
        `<guid isPermaLink="true">${url}</guid>`,
        `<pubDate>${new Date(`${article.date}T12:00:00-03:00`).toUTCString()}</pubDate>`,
        `<dc:creator>${escapeXml(article.author)}</dc:creator>`,
        `<description>${escapeXml(article.description)}</description>`,
        "</item>",
      ].join("");
    })
    .join("");
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    `<title>${escapeXml(`Diário · ${site.name}`)}</title>`,
    `<link>${absoluteUrl("/diario")}</link>`,
    `<atom:link href="${absoluteUrl("/diario/rss.xml")}" rel="self" type="application/rss+xml"/>`,
    "<description>Vinho do Cerrado, safra e mesa, pela família Ander &amp; Oliveira.</description>",
    "<language>pt-BR</language>",
    items,
    "</channel>",
    "</rss>",
  ].join("");
}
