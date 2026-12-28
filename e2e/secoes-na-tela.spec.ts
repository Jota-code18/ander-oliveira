import { expect, test } from "@playwright/test";

/**
 * Cada seção cabe inteira na tela (issue #36). A primeira seção vai até o topo,
 * sob o cabeçalho transparente; as demais precisam caber abaixo do cabeçalho fixo.
 */
const telas = [
  { nome: "notebook 1280×720", width: 1280, height: 720 },
  { nome: "notebook 1366×768", width: 1366, height: 768 },
  { nome: "desktop 1440×900", width: 1440, height: 900 },
  { nome: "celular 390×844", width: 390, height: 844 },
  { nome: "celular 360×740", width: 360, height: 740 },
];

for (const tela of telas) {
  for (const path of ["/", "/primeira-safra"]) {
    test(`seções de ${path} cabem na tela do ${tela.nome}`, async ({ browser, baseURL }) => {
      test.skip(test.info().project.name !== "desktop", "as telas são medidas uma vez só");
      const context = await browser.newContext({
        viewport: { width: tela.width, height: tela.height },
      });
      await context.addCookies([{ name: "ao_maioridade", value: "sim", url: baseURL ?? "" }]);
      const page = await context.newPage();
      await page.goto(path);
      const medidas = await page.evaluate(() => {
        const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
        return {
          header,
          secoes: [...document.querySelectorAll("main > section")].map((secao) => ({
            nome: secao.getAttribute("aria-labelledby") ?? "",
            altura: Math.round(secao.getBoundingClientRect().height),
          })),
        };
      });
      medidas.secoes.forEach((secao, index) => {
        const limite = index === 0 ? tela.height : tela.height - medidas.header;
        expect(secao.altura, `${secao.nome} em ${tela.nome}`).toBeLessThanOrEqual(limite);
      });
      await context.close();
    });
  }
}
