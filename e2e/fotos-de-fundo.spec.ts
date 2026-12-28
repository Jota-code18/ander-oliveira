import { expect, type Page, test } from "@playwright/test";

/** Foto 1×1 no lugar do CDN: o teste não depende da rede nem do Unsplash. */
const PIXEL = Buffer.from(
  "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/yQALCAABAAEBAREA/8wABgAQEAX/2gAIAQEAAD8A0s8g/9k=",
  "base64",
);

async function fotosDaPagina(page: Page, path: string) {
  await page.route("https://images.unsplash.com/**", (route) =>
    route.fulfill({ status: 200, contentType: "image/jpeg", body: PIXEL }),
  );
  await page.goto(path);
  return page.locator("[data-backdrop] img");
}

test.describe("Fotos de fundo", () => {
  test.beforeEach(async ({ context, baseURL }) => {
    await context.addCookies([{ name: "ao_maioridade", value: "sim", url: baseURL ?? "" }]);
  });

  test("Home tem foto na abertura, no Cerrado e no Clube", async ({ page }) => {
    const fotos = await fotosDaPagina(page, "/");
    await expect(fotos).toHaveCount(3);
    for (const foto of await fotos.all()) {
      await expect(foto).toHaveAttribute("alt", "");
      await expect(foto).toHaveAttribute("src", /^https:\/\/images\.unsplash\.com\/photo-/);
    }
    // Só a primeira dobra carrega na hora; as outras esperam a rolagem.
    await expect(fotos.first()).toHaveAttribute("loading", "eager");
    await expect(fotos.nth(1)).toHaveAttribute("loading", "lazy");
    await expect(fotos.nth(2)).toHaveAttribute("loading", "lazy");
  });

  test("Primeira Safra tem foto na abertura e no formulário", async ({ page }) => {
    const fotos = await fotosDaPagina(page, "/primeira-safra");
    await expect(fotos).toHaveCount(2);
    await expect(fotos.first()).toHaveAttribute("loading", "eager");
    await expect(fotos.nth(1)).toHaveAttribute("loading", "lazy");
  });

  test("a foto fica atrás do conteúdo e escondida dos leitores de tela", async ({ page }) => {
    await fotosDaPagina(page, "/");
    const fundo = page.locator("[data-backdrop]").first();
    await expect(fundo).toHaveAttribute("aria-hidden", "true");
    await expect(page.locator("h1")).toBeVisible();
    // O título continua clicável/selecionável: nada da foto fica por cima dele.
    const caixa = await page.locator("h1").boundingBox();
    if (!caixa) throw new Error("h1 sem caixa");
    const noTopo = await page.evaluate(
      ([x, y]) => document.elementFromPoint(x, y)?.closest("h1") !== null,
      [caixa.x + 10, caixa.y + caixa.height / 2],
    );
    expect(noTopo).toBe(true);
  });
});
