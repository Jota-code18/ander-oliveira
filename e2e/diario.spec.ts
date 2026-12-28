import { expect, test } from "@playwright/test";

test.describe("Diário", () => {
  test.beforeEach(async ({ context, baseURL }) => {
    await context.addCookies([{ name: "ao_maioridade", value: "sim", url: baseURL ?? "" }]);
  });

  test("lista os artigos e abre um deles com autor, data e fontes", async ({ page }) => {
    await page.goto("/diario");
    await expect(page.locator("h1")).toHaveText("Diário");
    await page
      .getByRole("link", { name: "Vinho de inverno: como a uva amadurece no Cerrado" })
      .click();
    await expect(page).toHaveURL(/\/diario\/vinho-de-inverno-no-cerrado$/);
    await expect(page.locator("h1:visible")).toHaveCount(1);
    await expect(page.getByText("Por Família Ander & Oliveira")).toBeVisible();
    await expect(page.locator("time:visible").first()).toHaveAttribute("datetime", "2026-12-28");
    await expect(page.getByRole("heading", { level: 2, name: "Fontes" })).toBeVisible();
  });

  test("artigo traz JSON-LD BlogPosting", async ({ page }) => {
    await page.goto("/diario/como-servir-vinho-tinto-no-calor");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.flatMap((block) => {
      const data = JSON.parse(block);
      return (Array.isArray(data) ? data : [data]).map((item) => item["@type"]);
    });
    expect(types).toContain("BlogPosting");
  });

  test("slug desconhecido mostra a página de não encontrado, fora do índice", async ({ page }) => {
    // Com Cache Components, um slug fora de generateStaticParams pode responder 200 por streaming;
    // o Next põe noindex e mostra a página de não encontrado.
    await page.goto(`/diario/nao-existe-${Date.now()}`);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1);
    await expect(
      page.getByRole("heading", { level: 1, name: "Página não encontrada" }),
    ).toBeVisible();
  });

  test("RSS lista os artigos", async ({ request }) => {
    const response = await request.get("/diario/rss.xml");
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("application/rss+xml");
    const body = await response.text();
    expect(body).toContain("/diario/vinho-de-inverno-no-cerrado");
    expect(body).toContain("/diario/como-servir-vinho-tinto-no-calor");
  });
});

test("em páginas claras o cabeçalho já começa com fundo escuro", async ({
  page,
  context,
  baseURL,
}) => {
  await context.addCookies([{ name: "ao_maioridade", value: "sim", url: baseURL ?? "" }]);
  await page.goto("/diario");
  const fundo = await page
    .locator("header")
    .first()
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(fundo).not.toBe("rgba(0, 0, 0, 0)");
});
