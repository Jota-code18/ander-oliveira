import { describe, expect, it } from "vitest";
import {
  absoluteUrl,
  blogPostingJsonLd,
  breadcrumbJsonLd,
  launchEventJsonLd,
  openGraphFor,
  pages,
  serializeJsonLd,
  websiteJsonLd,
  wineryJsonLd,
} from "./seo";

describe("absoluteUrl", () => {
  it("monta a URL no domínio do site", () => {
    expect(absoluteUrl("/primeira-safra")).toBe("https://andereoliveira.com.br/primeira-safra");
  });
});

describe("pages", () => {
  it("tem caminhos únicos que começam com /", () => {
    const paths = pages.map((page) => page.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const path of paths) expect(path.startsWith("/")).toBe(true);
  });
});

describe("serializeJsonLd", () => {
  it("escapa < para não fechar a tag script", () => {
    expect(serializeJsonLd({ a: "</script>" })).toBe('{"a":"\\u003c/script>"}');
  });
});

describe("wineryJsonLd", () => {
  it("descreve a vinícola em Goiás sem sameAs vazio", () => {
    const data = wineryJsonLd();
    expect(data["@type"]).toBe("Winery");
    expect(data.address.addressRegion).toBe("GO");
    expect(data).not.toHaveProperty("sameAs");
  });
});

describe("websiteJsonLd", () => {
  it("aponta para a vinícola como publisher", () => {
    expect(websiteJsonLd().publisher["@id"]).toBe(wineryJsonLd()["@id"]);
  });
});

describe("breadcrumbJsonLd", () => {
  it("numera os itens a partir de 1 com URL absoluta", () => {
    const data = breadcrumbJsonLd([
      { name: "Início", path: "/" },
      { name: "Primeira Safra", path: "/primeira-safra" },
    ]);
    expect(data.itemListElement[1]).toEqual({
      "@type": "ListItem",
      position: 2,
      name: "Primeira Safra",
      item: "https://andereoliveira.com.br/primeira-safra",
    });
  });
});

describe("launchEventJsonLd", () => {
  it("não existe sem data", () => {
    expect(launchEventJsonLd(null)).toBeNull();
  });

  it("usa a data informada", () => {
    expect(launchEventJsonLd("2027-03-06T10:00:00-03:00")?.startDate).toBe(
      "2027-03-06T10:00:00-03:00",
    );
  });
});

describe("openGraphFor", () => {
  it("usa o caminho da página e a imagem padrão", () => {
    const og = openGraphFor("/primeira-safra");
    expect(og.url).toBe("/primeira-safra");
    expect(og.images[0]).toMatchObject({ url: "/images/og.jpg", width: 1200, height: 630 });
  });
});

describe("blogPostingJsonLd", () => {
  it("descreve o artigo com autor, data e URL absoluta", () => {
    const data = blogPostingJsonLd({
      slug: "teste",
      title: "Título",
      description: "Descrição",
      date: "2026-12-28",
      author: "Família",
    });
    expect(data["@type"]).toBe("BlogPosting");
    expect(data.url).toBe("https://andereoliveira.com.br/diario/teste");
    expect(data.datePublished).toBe("2026-12-28");
    expect(data.author).toEqual({
      "@type": "Organization",
      name: "Família",
      url: "https://andereoliveira.com.br",
    });
  });
});
