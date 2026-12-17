import type { ErrorEvent } from "@sentry/nextjs";
import { describe, expect, it } from "vitest";
import { redactText, scrubEvent, sentryOptions } from "./observability";

describe("redactText", () => {
  it("remove números de telefone", () => {
    expect(redactText("falhou para (62) 99999-1234")).toBe("falhou para [removido]");
    expect(redactText("tel +55 62 99999 1234 ok")).toBe("tel [removido] ok");
  });

  it("mantém textos sem telefone", () => {
    expect(redactText("erro 500 no clube")).toBe("erro 500 no clube");
  });
});

describe("scrubEvent", () => {
  const base: ErrorEvent = {
    type: undefined,
    message: "inscrição de 62999991234 falhou",
    user: { id: "1", ip_address: "1.2.3.4" },
    request: {
      url: "https://andereoliveira.com.br/primeira-safra",
      cookies: { ao_maioridade: "sim" },
      data: { nome: "Maria", whatsapp: "62999991234" },
      headers: { cookie: "ao_maioridade=sim", "user-agent": "x" },
    },
    extra: { nome: "Maria", etapa: "envio" },
    exception: { values: [{ type: "Error", value: "telefone 62999991234 inválido" }] },
  };

  it("tira usuário, cookies e corpo da requisição", () => {
    const event = scrubEvent(base);
    expect(event.user).toBeUndefined();
    expect(event.request).toEqual({
      url: "https://andereoliveira.com.br/primeira-safra",
      headers: { "user-agent": "x" },
    });
  });

  it("tira telefones das mensagens e campos pessoais do extra", () => {
    const event = scrubEvent(base);
    expect(event.message).toBe("inscrição de [removido] falhou");
    expect(event.extra).toEqual({ etapa: "envio" });
    expect(event.exception?.values?.[0]?.value).toBe("telefone [removido] inválido");
  });

  it("não altera o evento original", () => {
    scrubEvent(base);
    expect(base.user).toBeDefined();
  });

  it("aceita evento mínimo", () => {
    expect(scrubEvent({ type: undefined })).toEqual({ type: undefined });
  });
});

describe("sentryOptions", () => {
  it("fica desligado sem DSN", () => {
    expect(sentryOptions(undefined).enabled).toBe(false);
  });

  it("liga com DSN e nunca envia dados pessoais por padrão", () => {
    const options = sentryOptions("https://chave@o0.ingest.sentry.io/1");
    expect(options.enabled).toBe(true);
    expect(options.sendDefaultPii).toBe(false);
    expect(options.beforeSend).toBe(scrubEvent);
  });
});
