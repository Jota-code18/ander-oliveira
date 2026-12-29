import { describe, expect, it, vi } from "vitest";
import { postToWebhook } from "./webhook";

describe("postToWebhook", () => {
  it("não chama nada sem destino", async () => {
    const fetcher = vi.fn();
    expect(await postToWebhook({ a: 1 }, undefined, fetcher)).toBe("indisponivel");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("envia JSON por POST com a data de criação", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true });
    expect(await postToWebhook({ a: 1 }, "https://exemplo.test/hook", fetcher)).toBe("salvo");
    const [url, init] = fetcher.mock.calls[0];
    expect(url).toBe("https://exemplo.test/hook");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({ "content-type": "application/json" });
    const body = JSON.parse(init.body);
    expect(body.a).toBe(1);
    expect(Number.isNaN(Date.parse(body.criadoEm))).toBe(false);
  });

  it("devolve erro quando o destino recusa ou cai", async () => {
    expect(
      await postToWebhook(
        {},
        "https://exemplo.test/hook",
        vi.fn().mockResolvedValue({ ok: false }),
      ),
    ).toBe("erro");
    expect(
      await postToWebhook({}, "https://exemplo.test/hook", vi.fn().mockRejectedValue(new Error())),
    ).toBe("erro");
  });
});
