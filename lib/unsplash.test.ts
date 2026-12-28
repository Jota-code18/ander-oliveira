import { describe, expect, it } from "vitest";
import { unsplashLoader, unsplashSrc } from "./unsplash";

describe("unsplashLoader", () => {
  it("monta a URL do CDN com largura, qualidade e formato automático", () => {
    const url = new URL(unsplashLoader({ src: "photo-123-abc", width: 1080, quality: 60 }));
    expect(url.origin).toBe("https://images.unsplash.com");
    expect(url.pathname).toBe("/photo-123-abc");
    expect(url.searchParams.get("w")).toBe("1080");
    expect(url.searchParams.get("q")).toBe("60");
    expect(url.searchParams.get("auto")).toBe("format");
    expect(url.searchParams.get("fit")).toBe("crop");
  });

  it("usa qualidade 70 quando nenhuma é pedida", () => {
    const url = new URL(unsplashLoader({ src: "photo-1", width: 640 }));
    expect(url.searchParams.get("q")).toBe("70");
  });
});

describe("unsplashSrc", () => {
  it("põe o prefixo photo- no identificador", () => {
    expect(unsplashSrc({ id: "1662997959080-4905af54093e" })).toBe(
      "photo-1662997959080-4905af54093e",
    );
  });
});
