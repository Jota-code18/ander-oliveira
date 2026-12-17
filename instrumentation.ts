import * as Sentry from "@sentry/nextjs";
import { registerOTel } from "@vercel/otel";
import { sentryOptions } from "@/lib/observability";

export function register() {
  registerOTel({ serviceName: "ander-oliveira" });
  // Sem SENTRY_DSN o Sentry fica desligado (desenvolvimento e previews sem a variável).
  Sentry.init(sentryOptions(process.env.SENTRY_DSN));
}

export const onRequestError = Sentry.captureRequestError;
