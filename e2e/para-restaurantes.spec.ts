import { expect, test } from "@playwright/test";

test.describe("Para restaurantes", () => {
  test.beforeEach(async ({ context, baseURL, page }) => {
    await context.addCookies([{ name: "ao_maioridade", value: "sim", url: baseURL ?? "" }]);
    await page.route("https://images.unsplash.com/**", (route) => route.abort());
  });

  test("abre com um único h1 com a palavra-chave", async ({ page }) => {
    await page.goto("/para-restaurantes");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText("Vinho goiano para restaurantes");
  });

  test("mostra os erros do formulário comercial sem perder o que foi digitado", async ({
    page,
  }) => {
    await page.goto("/para-restaurantes#contato");
    await page.getByLabel("Nome da casa").fill("Bistrô do Lago");
    await page.getByRole("button", { name: "Enviar contato" }).click();
    await expect(page.getByText("Escreva seu nome.")).toBeVisible();
    await expect(page.getByText("Escolha o tipo de casa.")).toBeVisible();
    await expect(page.getByLabel("Nome da casa")).toHaveValue("Bistrô do Lago");
  });

  test("sem destino configurado, avisa que o contato ainda não está ligado", async ({ page }) => {
    await page.goto("/para-restaurantes#contato");
    await page.getByLabel("Nome da casa").fill("Bistrô do Lago");
    await page.getByLabel("Seu nome").fill("Ana Souza");
    await page.getByLabel("WhatsApp com DDD").fill("(62) 98888-7777");
    await page.getByLabel("Cidade", { exact: true }).fill("Goiânia");
    await page.getByLabel("Tipo de casa").selectOption("Restaurante");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Enviar contato" }).click();
    await expect(page.getByText("O contato pelo site ainda não está ligado")).toBeVisible();
  });

  test("o rodapé leva à página", async ({ page }) => {
    await page.goto("/");
    await page.locator("footer").getByRole("link", { name: "Para restaurantes" }).click();
    await expect(page).toHaveURL(/\/para-restaurantes$/);
  });
});
