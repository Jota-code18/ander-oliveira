import { describe, expect, it, vi } from "vitest";
import { saveLead } from "./comercial-store";

const lead = {
  company: "Bistrô do Lago",
  name: "Ana",
  whatsapp: "5562988887777",
  city: "Goiânia",
  type: "Restaurante" as const,
  message: null,
};

describe("saveLead", () => {
  it("não guarda nada sem destino configurado", async () => {
    const fetcher = vi.fn();
    expect(await saveLead(lead, undefined, fetcher)).toBe("indisponivel");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("marca a origem como comercial", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true });
    expect(await saveLead(lead, "https://exemplo.test/hook", fetcher)).toBe("salvo");
    const [, init] = fetcher.mock.calls[0];
    expect(JSON.parse(init.body)).toMatchObject({ ...lead, origem: "comercial" });
  });
});
