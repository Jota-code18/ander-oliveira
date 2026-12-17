/** Inscrição no Clube de Fundadores: validação pura, sem acesso a rede. */

export type ClubSignup = {
  name: string;
  /** Telefone normalizado em E.164 sem "+", ex.: 5562999999999 */
  whatsapp: string;
  city: string | null;
  bottles: number | null;
};

export type FieldErrors = Partial<Record<"name" | "whatsapp" | "consent" | "bottles", string>>;

export type ValidationResult = { ok: true; data: ClubSignup } | { ok: false; errors: FieldErrors };

export const MAX_BOTTLES_HINT = 60;

type Input = Record<string, FormDataEntryValue | string | null | undefined>;

function text(value: Input[string]): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

/** Aceita números brasileiros com DDD (10 ou 11 dígitos), com ou sem 55. */
export function normalizeBrazilPhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = digits.replace(/^0+/, "");
  if (digits.length === 10 || digits.length === 11) digits = `55${digits}`;
  if (!digits.startsWith("55")) return null;
  const local = digits.slice(2);
  if (local.length !== 10 && local.length !== 11) return null;
  const ddd = Number(local.slice(0, 2));
  if (ddd < 11 || ddd > 99) return null;
  if (local.length === 11 && local[2] !== "9") return null;
  return digits;
}

export function validateSignup(input: Input): ValidationResult {
  const errors: FieldErrors = {};

  const name = text(input.name);
  if (name.length < 2) errors.name = "Escreva seu nome.";
  else if (name.length > 80) errors.name = "Use até 80 caracteres.";

  const whatsapp = normalizeBrazilPhone(text(input.whatsapp));
  if (!whatsapp) errors.whatsapp = "Informe um WhatsApp com DDD, como (62) 99999-9999.";

  if (input.consent !== "on" && input.consent !== "true") {
    errors.consent = "Precisamos do seu consentimento para entrar em contato.";
  }

  const cityText = text(input.city);
  const city = cityText ? cityText.slice(0, 60) : null;

  const bottlesText = text(input.bottles);
  let bottles: number | null = null;
  if (bottlesText) {
    const parsed = Number(bottlesText);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > MAX_BOTTLES_HINT) {
      errors.bottles = `Use um número de 1 a ${MAX_BOTTLES_HINT}, ou deixe em branco.`;
    } else {
      bottles = parsed;
    }
  }

  if (Object.keys(errors).length > 0 || !whatsapp) return { ok: false, errors };
  return { ok: true, data: { name, whatsapp, city, bottles } };
}
