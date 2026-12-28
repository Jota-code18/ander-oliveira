import { describe, expect, it } from "vitest";
import { MAX_BOTTLES_HINT, normalizeBrazilPhone, validateSignup } from "./clube";

describe("normalizeBrazilPhone", () => {
  it.each([
    ["(62) 99999-9999", "5562999999999"],
    ["62 3333-4444", "556233334444"],
    ["+55 62 99999-9999", "5562999999999"],
    ["062999999999", "5562999999999"],
  ])("aceita %s", (raw, expected) => {
    expect(normalizeBrazilPhone(raw)).toBe(expected);
  });

  it.each([
    ["99999-9999"],
    ["+1 212 555 0100"],
    ["(62) 89999-9999"],
    ["(10) 99999-9999"],
    ["55 62 9999"],
    [""],
  ])("recusa %s", (raw) => {
    expect(normalizeBrazilPhone(raw)).toBeNull();
  });
});

const valid = { name: "  Maria   Silva ", whatsapp: "(62) 99999-9999", consent: "on" };

describe("validateSignup", () => {
  it("aceita o mínimo: nome, WhatsApp e consentimento", () => {
    expect(validateSignup(valid)).toEqual({
      ok: true,
      data: { name: "Maria Silva", whatsapp: "5562999999999", city: null, bottles: null },
    });
  });

  it("guarda cidade e garrafas quando informadas", () => {
    const result = validateSignup({ ...valid, city: " Goiânia ", bottles: "6" });
    expect(result).toEqual({
      ok: true,
      data: { name: "Maria Silva", whatsapp: "5562999999999", city: "Goiânia", bottles: 6 },
    });
  });

  it("aceita consentimento enviado como true", () => {
    expect(validateSignup({ ...valid, consent: "true" }).ok).toBe(true);
  });

  it("exige nome com pelo menos 2 letras", () => {
    const result = validateSignup({ ...valid, name: " a " });
    expect(result).toEqual({ ok: false, errors: { name: "Escreva seu nome." } });
  });

  it("limita o nome a 80 caracteres", () => {
    const result = validateSignup({ ...valid, name: "a".repeat(81) });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.name).toBe("Use até 80 caracteres.");
    expect(validateSignup({ ...valid, name: "a".repeat(80) }).ok).toBe(true);
  });

  it("exige WhatsApp válido", () => {
    const result = validateSignup({ ...valid, whatsapp: "123" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.whatsapp).toMatch(/DDD/);
  });

  it("exige consentimento (LGPD)", () => {
    const result = validateSignup({ ...valid, consent: null });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors)).toEqual(["consent"]);
  });

  it("não aceita garrafas fora do intervalo nem fracionadas", () => {
    for (const bottles of ["0", "2.5", "abc", String(MAX_BOTTLES_HINT + 1)]) {
      const result = validateSignup({ ...valid, bottles });
      expect(result.ok).toBe(false);
    }
    expect(validateSignup({ ...valid, bottles: String(MAX_BOTTLES_HINT) }).ok).toBe(true);
    expect(validateSignup({ ...valid, bottles: "1" }).ok).toBe(true);
  });

  it("corta a cidade em 60 caracteres", () => {
    const result = validateSignup({ ...valid, city: "x".repeat(70) });
    expect(result.ok && result.data.city?.length).toBe(60);
  });

  it("junta todos os erros de uma vez", () => {
    const result = validateSignup({});
    expect(result.ok).toBe(false);
    if (!result.ok)
      expect(Object.keys(result.errors).sort()).toEqual(["consent", "name", "whatsapp"]);
  });
});

describe("casos de borda do Clube", () => {
  it("aceita o menor DDD do país (11)", () => {
    expect(normalizeBrazilPhone("(11) 99999-9999")).toBe("5511999999999");
  });

  it("tira todos os zeros do começo, inclusive o 00 de discagem internacional", () => {
    expect(normalizeBrazilPhone("0055 62 99999-9999")).toBe("5562999999999");
  });

  it("recusa número de outro país", () => {
    expect(normalizeBrazilPhone("+44 62 99999-9999")).toBeNull();
  });

  it("aceita nome com 2 letras", () => {
    const result = validateSignup({ name: "Jo", whatsapp: "(62) 99999-9999", consent: "on" });
    expect(result.ok).toBe(true);
  });

  it("explica o erro de consentimento e de garrafas", () => {
    const result = validateSignup({
      name: "Maria",
      whatsapp: "(62) 99999-9999",
      bottles: "0",
    });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.consent).toMatch(/consentimento/);
    expect(result.errors.bottles).toMatch(new RegExp(`1 a ${MAX_BOTTLES_HINT}`));
  });
});
