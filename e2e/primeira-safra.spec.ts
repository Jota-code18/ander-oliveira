import { expect, test } from "@playwright/test";

test.beforeEach(async ({ context, baseURL }) => {
  await context.addCookies([{ name: "ao_maioridade", value: "sim", url: baseURL ?? "" }]);
});

test("a página da Primeira Safra tem um h1 e o FAQ em JSON-LD", async ({ page }) => {
  await page.goto("/primeira-safra");
  await expect(page.locator("h1")).toHaveCount(1);
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(blocks.map((block) => JSON.parse(block)["@type"])).toContain("FAQPage");
});

test("o formulário mostra os erros sem perder o que foi digitado", async ({ page }) => {
  await page.goto("/primeira-safra#clube");
  await page.getByLabel("Nome").fill("Maria");
  await page.getByLabel("WhatsApp com DDD").fill("123");
  await page.getByRole("button", { name: "Entrar no Clube de Fundadores" }).click();
  await expect(page.getByText("Informe um WhatsApp com DDD", { exact: false })).toBeVisible();
  await expect(page.getByText("Precisamos do seu consentimento")).toBeVisible();
  await expect(page.getByLabel("Nome")).toHaveValue("Maria");
});

test("sem destino configurado, avisa que as inscrições ainda não abriram", async ({ page }) => {
  await page.goto("/primeira-safra#clube");
  await page.getByLabel("Nome").fill("Maria Silva");
  await page.getByLabel("WhatsApp com DDD").fill("(62) 99999-9999");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Entrar no Clube de Fundadores" }).click();
  await expect(page.getByText("As inscrições ainda não abriram")).toBeVisible();
});

test("a política de privacidade existe", async ({ page }) => {
  await page.goto("/privacidade");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Política de privacidade");
});

test("a página de trocas e devoluções explica a desistência em 7 dias", async ({ page }) => {
  await page.goto("/trocas-e-devolucoes");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Trocas e devoluções");
  await expect(page.getByRole("heading", { level: 2, name: /7 dias/ })).toBeVisible();
  await expect(
    page.locator("footer").getByRole("link", { name: "Trocas e devoluções" }),
  ).toBeVisible();
});
