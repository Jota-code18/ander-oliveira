import type { ClubSignup } from "./clube";

export type SaveResult = "salvo" | "indisponivel" | "erro";

type Fetcher = (url: string, init: RequestInit) => Promise<Pick<Response, "ok">>;

/**
 * Envia a inscrição para o destino configurado em CLUBE_WEBHOOK_URL
 * (planilha, automação ou, depois, a Shopify). Sem destino configurado,
 * nada é guardado e o formulário avisa que as inscrições ainda não abriram.
 * Nunca registra nome ou telefone em logs.
 */
export async function saveSignup(
  signup: ClubSignup,
  webhookUrl: string | undefined = process.env.CLUBE_WEBHOOK_URL,
  fetcher: Fetcher = fetch,
): Promise<SaveResult> {
  if (!webhookUrl) return "indisponivel";
  try {
    const response = await fetcher(webhookUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...signup, origem: "site", criadoEm: new Date().toISOString() }),
    });
    return response.ok ? "salvo" : "erro";
  } catch {
    return "erro";
  }
}
