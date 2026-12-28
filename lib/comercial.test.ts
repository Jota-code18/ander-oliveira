import { describe, expect, it } from "vitest";
import { BUSINESS_TYPES, MAX_MESSAGE, validateLead } from "./comercial";

const valid = {
  company: "  Bistrô   do Lago ",
  name: "Ana Souza",
  whatsapp: "(62) 98888-7777",
  city: " Goiânia ",
  type: "Restaurante",
  consent: "on",
};

describe("validateLead", () => {
  it("aceita o contato completo e normaliza os campos", () => {
    expect(validateLead({ ...valid, message: "  Queremos na carta.  " })).toEqual({
      ok: true,
      data: {
        company: "Bistrô do Lago",
        name: "Ana Souza",
        whatsapp: "5562988887777",
        city: "Goiânia",
        type: "Restaurante",
        message: "Queremos na carta.",
      },
    });
  });

  it("mensagem é opcional", () => {
    const result = validateLead(valid);
    expect(result.ok && result.data.message).toBeNull();
  });

  it("aceita consentimento enviado como true", () => {
    expect(validateLead({ ...valid, consent: "true" }).ok).toBe(true);
  });

  it.each(BUSINESS_TYPES)("aceita o tipo %s", (type) => {
    expect(validateLead({ ...valid, type }).ok).toBe(true);
  });

  it("aceita nomes com 2 letras e nos limites de tamanho", () => {
    expect(validateLead({ ...valid, company: "Lá", name: "Jo", city: "Ré" }).ok).toBe(true);
    expect(
      validateLead({
        ...valid,
        company: "a".repeat(100),
        name: "a".repeat(80),
        city: "a".repeat(60),
        message: "a".repeat(MAX_MESSAGE),
      }).ok,
    ).toBe(true);
  });

  it("recusa campos longos demais", () => {
    const result = validateLead({
      ...valid,
      company: "a".repeat(101),
      name: "a".repeat(81),
      city: "a".repeat(61),
      message: "a".repeat(MAX_MESSAGE + 1),
    });
    expect(result).toEqual({
      ok: false,
      errors: {
        company: "Use até 100 caracteres.",
        name: "Use até 80 caracteres.",
        city: "Use até 60 caracteres.",
        message: `Use até ${MAX_MESSAGE} caracteres.`,
      },
    });
  });

  it("junta todos os erros de uma vez", () => {
    expect(validateLead({ type: "Padaria" })).toEqual({
      ok: false,
      errors: {
        company: "Escreva o nome da casa.",
        name: "Escreva seu nome.",
        whatsapp: "Informe um WhatsApp com DDD, como (62) 99999-9999.",
        city: "Escreva a cidade.",
        type: "Escolha o tipo de casa.",
        consent: "Precisamos do seu consentimento para entrar em contato.",
      },
    });
  });

  it("recusa só o tipo inválido quando o resto está certo", () => {
    expect(validateLead({ ...valid, type: "Outro tipo" })).toEqual({
      ok: false,
      errors: { type: "Escolha o tipo de casa." },
    });
  });
});
