import { describe, expect, it, vi } from "vitest";
import { saveSignup } from "./clube-store";

const signup = { name: "Maria", whatsapp: "5562999999999", city: null, bottles: 2 };

describe("saveSignup", () => {
  it("não guarda nada sem destino configurado", async () => {
    const fetcher = vi.fn();
    expect(await saveSignup(signup, undefined, fetcher)).toBe("indisponivel");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("envia JSON ao webhook e confirma", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true });
    expect(await saveSignup(signup, "https://exemplo.test/hook", fetcher)).toBe("salvo");
    const [url, init] = fetcher.mock.calls[0];
    expect(url).toBe("https://exemplo.test/hook");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({ "content-type": "application/json" });
    expect(JSON.parse(init.body)).toMatchObject({ ...signup, origem: "site" });
  });

  it("devolve erro quando o destino recusa", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: false });
    expect(await saveSignup(signup, "https://exemplo.test/hook", fetcher)).toBe("erro");
  });

  it("devolve erro quando a rede falha", async () => {
    const fetcher = vi.fn().mockRejectedValue(new Error("offline"));
    expect(await saveSignup(signup, "https://exemplo.test/hook", fetcher)).toBe("erro");
  });
});
