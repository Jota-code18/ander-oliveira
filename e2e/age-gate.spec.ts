import { expect, test } from "@playwright/test";

test.describe("Verificação de idade", () => {
  test("pergunta na primeira visita e lembra a resposta", async ({ page }) => {
    await page.goto("/");
    const dialog = page.getByRole("dialog", { name: "Você tem 18 anos ou mais?" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeVisible();

    await dialog.getByRole("button", { name: "Sim, tenho" }).click();
    await expect(dialog).toBeHidden();

    await page.reload();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("dialog")).toBeHidden();
  });

  test("quem responde não continua bloqueado", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Não" }).click();
    await expect(page.getByRole("heading", { name: "Até breve" })).toBeVisible();
  });

  test("robôs de busca não veem o modal e leem o conteúdo", async ({ browser }) => {
    const context = await browser.newContext({
      userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("dialog")).toBeHidden();
    await context.close();
  });
});
