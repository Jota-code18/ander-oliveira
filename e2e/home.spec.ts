import { expect, test } from "@playwright/test";

test.describe("Home", () => {
  test.beforeEach(async ({ context, baseURL }) => {
    await context.addCookies([{ name: "ao_maioridade", value: "sim", url: baseURL ?? "" }]);
  });

  test("abre com um único h1 e a copy nova", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText("Vinho do Cerrado, feito com calma.");
  });

  test("mostra o Saurá e não mostra o rótulo Ander & Oliveira como vinho", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 2, name: "Saurá" })).toBeVisible();
    await expect(page.getByText(/em breve/i)).toHaveCount(0);
  });

  test("rodapé traz a advertência legal", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByText("Beba com moderação. Venda proibida para menores de 18 anos.").first(),
    ).toBeVisible();
  });

  test("CTA leva ao Clube de Fundadores", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("link", { name: "Entrar no Clube de Fundadores" }).first(),
    ).toHaveAttribute("href", "/primeira-safra#clube");
  });
});
