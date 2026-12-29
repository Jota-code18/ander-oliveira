import { describe, expect, it } from "vitest";
import {
  AGE_COOKIE,
  AGE_COOKIE_MAX_AGE,
  confirmationCookie,
  hasConfirmedAge,
  isBot,
  readCookie,
  shouldAskAge,
} from "./age-gate";

const CHROME = "Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 Chrome/131 Safari/537.36";
const GOOGLEBOT = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";

describe("isBot", () => {
  it("reconhece robôs de busca e de pré-visualização", () => {
    expect(isBot(GOOGLEBOT)).toBe(true);
    expect(isBot("WhatsApp/2.23")).toBe(true);
    expect(isBot("GPTBot/1.0")).toBe(true);
  });

  it("não trata navegadores comuns como robôs", () => {
    expect(isBot(CHROME)).toBe(false);
    expect(isBot("")).toBe(false);
    expect(isBot(null)).toBe(false);
  });
});

describe("readCookie", () => {
  it("lê o valor pelo nome exato", () => {
    expect(readCookie("a=1; ao_maioridade=sim; b=2", AGE_COOKIE)).toBe("sim");
  });

  it("não confunde nomes parecidos", () => {
    expect(readCookie("xao_maioridade=sim", AGE_COOKIE)).toBeNull();
  });

  it("mantém sinais de igual no valor e decodifica", () => {
    expect(readCookie("k=a%20b=c", "k")).toBe("a b=c");
  });

  it("tira espaços em volta do valor", () => {
    expect(readCookie("k= sim ", "k")).toBe("sim");
  });

  it("retorna null sem o cookie", () => {
    expect(readCookie("", AGE_COOKIE)).toBeNull();
  });
});

describe("hasConfirmedAge e shouldAskAge", () => {
  it("pergunta a quem ainda não confirmou", () => {
    expect(hasConfirmedAge("")).toBe(false);
    expect(shouldAskAge("", CHROME)).toBe(true);
  });

  it("não pergunta de novo depois da confirmação", () => {
    expect(hasConfirmedAge(`${AGE_COOKIE}=sim`)).toBe(true);
    expect(shouldAskAge(`${AGE_COOKIE}=sim`, CHROME)).toBe(false);
  });

  it("não aceita outro valor no cookie", () => {
    expect(shouldAskAge(`${AGE_COOKIE}=nao`, CHROME)).toBe(true);
  });

  it("nunca pergunta a robôs", () => {
    expect(shouldAskAge("", GOOGLEBOT)).toBe(false);
  });
});

describe("confirmationCookie", () => {
  it("dura um ano e vale para o site todo", () => {
    const cookie = confirmationCookie(false);
    expect(cookie).toBe(`${AGE_COOKIE}=sim; Path=/; Max-Age=${AGE_COOKIE_MAX_AGE}; SameSite=Lax`);
    expect(AGE_COOKIE_MAX_AGE).toBe(31_536_000);
  });

  it("marca Secure em HTTPS", () => {
    expect(confirmationCookie(true).endsWith("; Secure")).toBe(true);
  });
});
