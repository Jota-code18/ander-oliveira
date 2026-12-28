import type { ClubSignup } from "./clube";
import { type Fetcher, postToWebhook, type SaveResult } from "./webhook";

/**
 * Envia a inscrição para o destino configurado em CLUBE_WEBHOOK_URL
 * (planilha, automação ou, depois, a Shopify). Sem destino configurado,
 * nada é guardado e o formulário avisa que as inscrições ainda não abriram.
 * Nunca registra nome ou telefone em logs.
 */
export function saveSignup(
  signup: ClubSignup,
  webhookUrl: string | undefined = process.env.CLUBE_WEBHOOK_URL,
  fetcher?: Fetcher,
): Promise<SaveResult> {
  return postToWebhook({ ...signup, origem: "site" }, webhookUrl, fetcher);
}
