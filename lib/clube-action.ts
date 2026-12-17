"use server";

import { type FieldErrors, validateSignup } from "./clube";
import { saveSignup } from "./clube-store";

export type ClubFormState =
  | { status: "inicial" }
  | { status: "invalido"; errors: FieldErrors; values: Record<string, string> }
  | { status: "salvo"; name: string }
  | { status: "indisponivel" }
  | { status: "erro" };

export async function joinClub(_prev: ClubFormState, formData: FormData): Promise<ClubFormState> {
  // Campo escondido contra robôs de spam: pessoas não o preenchem.
  if (formData.get("site")) return { status: "salvo", name: "" };

  const input = Object.fromEntries(formData.entries());
  const result = validateSignup(input);
  if (!result.ok) {
    const values: Record<string, string> = {};
    for (const key of ["name", "whatsapp", "city", "bottles"]) {
      const value = formData.get(key);
      if (typeof value === "string") values[key] = value;
    }
    return { status: "invalido", errors: result.errors, values };
  }

  const saved = await saveSignup(result.data);
  if (saved === "salvo") return { status: "salvo", name: result.data.name.split(" ")[0] ?? "" };
  return { status: saved };
}
