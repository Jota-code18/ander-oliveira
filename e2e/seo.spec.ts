import { expect, test } from "@playwright/test";

test.describe("SEO", () => {
  test("sitemap lista as páginas públicas", async ({ request }) => {
    const body = await (await request.get("/sitemap.xml")).text();
    expect(body).toContain("https://andereoliveira.com.br/primeira-safra");
    expect(body).toContain("https://andereoliveira.com.br/privacidade");
  });

  test("robots libera o site e aponta o sitemap", async ({ request }) => {
    const body = await (await request.get("/robots.txt")).text();
    expect(body).toContain("Allow: /");
    expect(body).toContain("Sitemap: https://andereoliveira.com.br/sitemap.xml");
  });

  test("llms.txt existe e fala do Saurá", async ({ request }) => {
    const response = await request.get("/llms.txt");
    expect(response.ok()).toBe(true);
    expect(await response.text()).toContain("Saurá");
  });

  for (const [path, types] of [
    ["/", ["Winery", "WebSite"]],
    ["/primeira-safra", ["FAQPage", "BreadcrumbList"]],
  ] as const) {
    test(`JSON-LD válido em ${path}`, async ({ page }) => {
      await page.goto(path);
      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      const found = blocks.map((block) => JSON.parse(block)["@type"]);
      for (const type of types) expect(found).toContain(type);
    });
  }

  test("páginas têm imagem de compartilhamento e canonical", async ({ page }) => {
    await page.goto("/primeira-safra");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /\/images\/og\.jpg$/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://andereoliveira.com.br/primeira-safra",
    );
  });
});
