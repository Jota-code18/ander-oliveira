import type { BusinessLead } from "./comercial";
import { type Fetcher, postToWebhook, type SaveResult } from "./webhook";

/**
 * Envia o contato comercial para a planilha (aba Comercial). Usa COMERCIAL_WEBHOOK_URL
 * ou, sem ela, o mesmo destino do Clube. Nunca registra nome ou telefone em logs.
 */
export function saveLead(
  lead: BusinessLead,
  webhookUrl: string | undefined = process.env.COMERCIAL_WEBHOOK_URL ??
    process.env.CLUBE_WEBHOOK_URL,
  fetcher?: Fetcher,
): Promise<SaveResult> {
  return postToWebhook({ ...lead, origem: "comercial" }, webhookUrl, fetcher);
}
