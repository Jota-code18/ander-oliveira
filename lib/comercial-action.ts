"use server";

import { type LeadErrors, validateLead } from "./comercial";
import { saveLead } from "./comercial-store";

export type LeadFormState =
  | { status: "inicial" }
  | { status: "invalido"; errors: LeadErrors; values: Record<string, string> }
  | { status: "salvo"; name: string }
  | { status: "indisponivel" }
  | { status: "erro" };

const FIELDS = ["company", "name", "whatsapp", "city", "type", "message"] as const;

export async function sendLead(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  // Campo escondido contra robôs de spam: pessoas não o preenchem.
  if (formData.get("site")) return { status: "salvo", name: "" };

  const result = validateLead(Object.fromEntries(formData.entries()));
  if (!result.ok) {
    const values: Record<string, string> = {};
    for (const key of FIELDS) {
      const value = formData.get(key);
      if (typeof value === "string") values[key] = value;
    }
    return { status: "invalido", errors: result.errors, values };
  }

  const saved = await saveLead(result.data);
  if (saved === "salvo") return { status: "salvo", name: result.data.name.split(" ")[0] ?? "" };
  return { status: saved };
}
