import { describe, expect, it } from "vitest";
import { articles, findArticle, formatDate } from "./diario";

describe("artigos do Diário", () => {
  it.each(articles.map((article) => [article.slug, article] as const))(
    "%s segue as regras de SEO e AEO",
    (_slug, article) => {
      expect(article.slug).toMatch(/^[a-z0-9-]+$/);
      expect(article.title.length).toBeLessThanOrEqual(60);
      expect(article.description.length).toBeLessThanOrEqual(155);
      const words = article.answer.split(/\s+/).length;
      expect(words).toBeGreaterThanOrEqual(40);
      expect(words).toBeLessThanOrEqual(60);
      expect(article.author).not.toBe("");
      expect(article.sources.length).toBeGreaterThan(0);
    },
  );

  it("tem slugs únicos", () => {
    const slugs = articles.map((article) => article.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("findArticle", () => {
  it("encontra pelo slug e devolve undefined quando não existe", () => {
    expect(findArticle(articles[0]?.slug ?? "")).toBe(articles[0]);
    expect(findArticle("nao-existe")).toBeUndefined();
  });
});

describe("formatDate", () => {
  it("escreve a data por extenso", () => {
    expect(formatDate("2026-12-28")).toBe("28 de dezembro de 2026");
    expect(formatDate("2027-03-01")).toBe("1 de março de 2027");
  });
});
