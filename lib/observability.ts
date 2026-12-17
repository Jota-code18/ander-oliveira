import type { ErrorEvent } from "@sentry/nextjs";

/**
 * Configuração comum do Sentry (cliente e servidor).
 * Regra do AGENTS.md: nenhum dado pessoal (nome, telefone) sai nos eventos.
 */

/** Campos de formulário que podem ter dado pessoal. */
const PERSONAL_FIELDS = /nome|name|whatsapp|telefone|phone|email|cidade|city/i;
const PHONE_LIKE = /(?:\+|\()?\d[\d\s().-]{7,}\d/g;

export function redactText(text: string): string {
  return text.replace(PHONE_LIKE, "[removido]");
}

/** Tira usuário, cookies, corpo da requisição e qualquer coisa parecida com telefone. */
export function scrubEvent<T extends ErrorEvent>(event: T): T {
  const clean = { ...event };
  delete clean.user;
  if (clean.request) {
    const { cookies: _cookies, data: _data, ...rest } = clean.request;
    const headers = { ...(rest.headers ?? {}) };
    delete headers.cookie;
    delete headers.Cookie;
    clean.request = { ...rest, headers };
  }
  if (clean.message) clean.message = redactText(clean.message);
  if (clean.extra) {
    clean.extra = Object.fromEntries(
      Object.entries(clean.extra).filter(([key]) => !PERSONAL_FIELDS.test(key)),
    );
  }
  if (clean.exception?.values) {
    clean.exception = {
      ...clean.exception,
      values: clean.exception.values.map((value) => ({
        ...value,
        value: value.value ? redactText(value.value) : value.value,
      })),
    };
  }
  return clean;
}

export function sentryOptions(dsn: string | undefined) {
  return {
    dsn,
    enabled: Boolean(dsn),
    environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.VERCEL_ENV ?? "development",
    sendDefaultPii: false,
    tracesSampleRate: 0.2,
    beforeSend: scrubEvent,
  };
}
