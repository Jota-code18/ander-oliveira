/** Contato comercial (restaurantes, bares, empórios): validação pura, sem acesso a rede. */
import { normalizeBrazilPhone } from "./clube";

export const BUSINESS_TYPES = ["Restaurante", "Bar", "Empório ou loja", "Hotel", "Outro"] as const;
export type BusinessType = (typeof BUSINESS_TYPES)[number];

export type BusinessLead = {
  company: string;
  name: string;
  /** Telefone normalizado em E.164 sem "+", ex.: 5562999999999 */
  whatsapp: string;
  city: string;
  type: BusinessType;
  message: string | null;
};

export type LeadErrors = Partial<
  Record<"company" | "name" | "whatsapp" | "city" | "type" | "message" | "consent", string>
>;

export type LeadResult = { ok: true; data: BusinessLead } | { ok: false; errors: LeadErrors };

export const MAX_MESSAGE = 600;

type Input = Record<string, FormDataEntryValue | string | null | undefined>;

function text(value: Input[string]): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function isBusinessType(value: string): value is BusinessType {
  return (BUSINESS_TYPES as readonly string[]).includes(value);
}

export function validateLead(input: Input): LeadResult {
  const errors: LeadErrors = {};

  const company = text(input.company);
  if (company.length < 2) errors.company = "Escreva o nome da casa.";
  else if (company.length > 100) errors.company = "Use até 100 caracteres.";

  const name = text(input.name);
  if (name.length < 2) errors.name = "Escreva seu nome.";
  else if (name.length > 80) errors.name = "Use até 80 caracteres.";

  const whatsapp = normalizeBrazilPhone(text(input.whatsapp));
  if (!whatsapp) errors.whatsapp = "Informe um WhatsApp com DDD, como (62) 99999-9999.";

  const city = text(input.city);
  if (city.length < 2) errors.city = "Escreva a cidade.";
  else if (city.length > 60) errors.city = "Use até 60 caracteres.";

  const type = text(input.type);
  if (!isBusinessType(type)) errors.type = "Escolha o tipo de casa.";

  const messageText = typeof input.message === "string" ? input.message.trim() : "";
  if (messageText.length > MAX_MESSAGE) errors.message = `Use até ${MAX_MESSAGE} caracteres.`;

  if (input.consent !== "on" && input.consent !== "true") {
    errors.consent = "Precisamos do seu consentimento para entrar em contato.";
  }

  if (Object.keys(errors).length > 0 || !whatsapp || !isBusinessType(type)) {
    return { ok: false, errors };
  }
  return {
    ok: true,
    data: { company, name, whatsapp, city, type, message: messageText || null },
  };
}
