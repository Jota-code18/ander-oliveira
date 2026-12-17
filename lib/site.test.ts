import { describe, expect, it } from "vitest";
import { whatsappLink } from "./site";

describe("whatsappLink", () => {
  it("retorna null sem número", () => {
    expect(whatsappLink(null)).toBeNull();
  });

  it("retorna null com número curto demais", () => {
    expect(whatsappLink("62 9999-9999")).toBeNull();
  });

  it("limpa o número e monta o link", () => {
    expect(whatsappLink("+55 (62) 99999-9999")).toBe("https://wa.me/5562999999999");
  });

  it("codifica a mensagem", () => {
    expect(whatsappLink("5562999999999", "Olá, tudo bem?")).toBe(
      "https://wa.me/5562999999999?text=Ol%C3%A1%2C%20tudo%20bem%3F",
    );
  });
});
