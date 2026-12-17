/** Verificação de idade 18+: regras puras, sem acesso ao navegador. */

export const AGE_COOKIE = "ao_maioridade";
const AGE_COOKIE_VALUE = "sim";
export const AGE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const BOT_PATTERN =
  /bot|crawler|spider|crawling|slurp|bingpreview|facebookexternalhit|whatsapp|telegram|lighthouse|chrome-lighthouse|gptbot|claudebot|perplexity|google-inspectiontool/i;

export function isBot(userAgent: string | null | undefined): boolean {
  if (!userAgent) return false;
  return BOT_PATTERN.test(userAgent);
}

export function readCookie(cookieHeader: string, name: string): string | null {
  for (const part of cookieHeader.split(";")) {
    const [rawKey, ...rest] = part.split("=");
    if (rawKey?.trim() === name) return decodeURIComponent(rest.join("=").trim());
  }
  return null;
}

export function hasConfirmedAge(cookieHeader: string): boolean {
  return readCookie(cookieHeader, AGE_COOKIE) === AGE_COOKIE_VALUE;
}

export function shouldAskAge(cookieHeader: string, userAgent: string | null | undefined): boolean {
  if (isBot(userAgent)) return false;
  return !hasConfirmedAge(cookieHeader);
}

export function confirmationCookie(secure: boolean): string {
  const parts = [
    `${AGE_COOKIE}=${AGE_COOKIE_VALUE}`,
    "Path=/",
    `Max-Age=${AGE_COOKIE_MAX_AGE}`,
    "SameSite=Lax",
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}
