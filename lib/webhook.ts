export type SaveResult = "salvo" | "indisponivel" | "erro";

export type Fetcher = (url: string, init: RequestInit) => Promise<Pick<Response, "ok">>;

/**
 * Envia um registro em JSON para o destino configurado (planilha ou automação).
 * Sem destino, nada é guardado. Nunca registra o conteúdo em logs.
 */
export async function postToWebhook(
  payload: Record<string, unknown>,
  webhookUrl: string | undefined,
  fetcher: Fetcher = fetch,
): Promise<SaveResult> {
  if (!webhookUrl) return "indisponivel";
  try {
    const response = await fetcher(webhookUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...payload, criadoEm: new Date().toISOString() }),
    });
    return response.ok ? "salvo" : "erro";
  } catch {
    return "erro";
  }
}
