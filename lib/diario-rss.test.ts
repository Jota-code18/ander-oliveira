import { describe, expect, it } from "vitest";
import type { Article } from "@/lib/content/diario";
import { articles } from "@/lib/content/diario";
import { diarioRss } from "./diario-rss";

const base: Article = {
  slug: "a",
  title: "Vinho & <mesa>",
  description: "Com \"aspas\" e 'apóstrofo'",
  date: "2026-01-10",
  author: "Família",
  answer: "",
  sections: [],
  sources: [],
};

describe("diarioRss", () => {
  it("escapa caracteres de XML", () => {
    const xml = diarioRss([base]);
    expect(xml).toContain("<title>Vinho &amp; &lt;mesa&gt;</title>");
    expect(xml).toContain("Com &quot;aspas&quot; e &apos;apóstrofo&apos;");
  });

  it("põe o artigo mais novo primeiro, com link absoluto", () => {
    const xml = diarioRss([base, { ...base, slug: "b", date: "2026-03-01" }]);
    expect(xml.indexOf("/diario/b")).toBeLessThan(xml.indexOf("/diario/a"));
    expect(xml).toContain("<link>https://andereoliveira.com.br/diario/a</link>");
    expect(xml).toContain("<pubDate>Sat, 10 Jan 2026 15:00:00 GMT</pubDate>");
  });

  it("inclui todos os artigos publicados", () => {
    const xml = diarioRss(articles);
    for (const article of articles) expect(xml).toContain(`/diario/${article.slug}`);
  });
});
