import { afterEach, describe, expect, it, vi } from "vitest";
import { sendLead } from "./comercial-action";

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

const valid = {
  company: "Bistrô do Lago",
  name: "Ana Souza",
  whatsapp: "(62) 98888-7777",
  city: "Goiânia",
  type: "Bar",
  consent: "on",
};

afterEach(() => vi.unstubAllEnvs());

describe("sendLead", () => {
  it("ignora robôs que preenchem o campo escondido", async () => {
    expect(await sendLead({ status: "inicial" }, form({ site: "x" }))).toEqual({
      status: "salvo",
      name: "",
    });
  });

  it("devolve os erros e o que foi digitado", async () => {
    const state = await sendLead({ status: "inicial" }, form({ company: "Lá", type: "Bar" }));
    expect(state.status).toBe("invalido");
    if (state.status !== "invalido") return;
    expect(state.values).toEqual({ company: "Lá", type: "Bar" });
    expect(state.errors.name).toBeDefined();
  });

  it("avisa quando ainda não há destino configurado", async () => {
    vi.stubEnv("COMERCIAL_WEBHOOK_URL", "");
    vi.stubEnv("CLUBE_WEBHOOK_URL", "");
    expect(await sendLead({ status: "inicial" }, form(valid))).toEqual({ status: "indisponivel" });
  });
});
