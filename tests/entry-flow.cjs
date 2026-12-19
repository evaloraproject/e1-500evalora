// Run against a local dev server: NODE_PATH=<playwright install>/node_modules node tests/entry-flow.cjs
// Requires Playwright and its Chromium/WebKit browsers. Never targets production by default.
const { chromium, webkit, devices } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const baseURL = process.env.TEST_BASE_URL || "http://localhost:5173";
const key = "desafio-1-500:v1";
const saved = { entries: { 7: { n: 7, actual: 5.25, at: 1700000000000 } }, order: [7] };

async function assertImageLoaded(page, alt) {
  const image = page.locator(`img[alt=${JSON.stringify(alt)}]`);
  await image.waitFor({ state: "visible" });
  await image.evaluate(async (element) => {
    const imageElement = element;
    try {
      await imageElement.decode();
    } catch {
      throw new Error(`Imagem não carregada: ${imageElement.currentSrc || imageElement.src}`);
    }
    if (imageElement.naturalWidth <= 0 || imageElement.naturalHeight <= 0) {
      throw new Error(`Imagem sem dimensões válidas: ${imageElement.currentSrc || imageElement.src}`);
    }
  });
}

async function assertRecommendationLogosLoaded(page) {
  const logos = page.locator('img[alt^="Logotipo "]');
  const expectedCount = await logos.count();
  assert.ok(expectedCount > 0, "Não foram encontrados logótipos nas recomendações.");
  for (let index = 0; index < expectedCount; index += 1) {
    const logo = logos.nth(index);
    await logo.scrollIntoViewIfNeeded();
    await logo.waitFor({ state: "visible" });
    await logo.evaluate(async (element) => {
      try {
        await element.decode();
      } catch {
        throw new Error(`Logótipo não carregado: ${element.currentSrc || element.src}`);
      }
      if (element.naturalWidth <= 0 || element.naturalHeight <= 0) {
        throw new Error(`Logótipo sem dimensões válidas: ${element.currentSrc || element.src}`);
      }
    });
  }
  assert.equal(await logos.count(), expectedCount, "Um ou mais logótipos foram substituídos por fallback.");
}

(async () => {
  await fs.mkdir("test-results", { recursive: true });
  for (const [name, engine, options] of [
    ["chromium", chromium, {}],
    ["iphone-webkit", webkit, devices["iPhone 13"]],
  ]) {
    const browser = await engine.launch();
    try {
      const context = await browser.newContext({ ...options, baseURL });
      const page = await context.newPage();
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: "CONTINUAR" }).waitFor();
      assert.equal(new URL(page.url()).pathname, "/");
      await assertImageLoaded(page, "E-VALORA — Desafio 1 → 500");
      await page.screenshot({ path: `test-results/${name}-cover.png`, fullPage: true });

      await page.getByRole("button", { name: "Virar a página", exact: true }).click();
      await page.waitForURL("**/boas-vindas");
      const start = page.getByRole("button", { name: "Começar o desafio" });
      await start.waitFor();
      const video = page.getByLabel("Vídeo de apresentação da E-VALORA");
      await video.waitFor({ state: "visible" });
      const play = page.getByRole("button", { name: "Reproduzir vídeo de apresentação" });
      await play.waitFor({ state: "visible" });
      assert.equal(await video.evaluate((element) => element.paused && !element.autoplay), true);
      assert.equal(await page.getByText("Ver guia rápido", { exact: true }).count(), 0);
      const videoUrl = await video.locator('source[type="video/mp4"]').getAttribute("src");
      assert.equal(videoUrl, "/media/evalora-apresentacao.mp4");
      const videoResponse = await page.request.get(videoUrl, { headers: { Range: "bytes=0-63" } });
      assert.equal(videoResponse.ok(), true);
      assert.match(videoResponse.headers()["content-type"] || "", /video\/mp4/);
      await play.click();
      await page.waitForFunction(() => {
        const element = document.querySelector('video[aria-label="Vídeo de apresentação da E-VALORA"]');
        return element && element.ended && element.duration > 0 && element.currentTime >= element.duration;
      });
      await page.screenshot({ path: `test-results/${name}-welcome.png`, fullPage: true });

      await page.getByRole("button", { name: "Começar o desafio" }).click();
      await page.waitForURL("**/app");
      await page.getByRole("button", { name: "Recomendações", exact: true }).click();
      await page.waitForURL("**/recomendacoes");
      await page.getByRole("heading", { name: "Recomendações" }).waitFor();
      await assertRecommendationLogosLoaded(page);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `test-results/${name}-recommendations-top.png` });
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.screenshot({ path: `test-results/${name}-recommendations-bottom.png` });
      await page.screenshot({ path: `test-results/${name}-recommendations.png`, fullPage: true });
      const music = page.getByRole("link", { name: /Ouvir música recomendada no YouTube/i });
      await music.waitFor();
      assert.equal(await music.getAttribute("href"), "https://www.youtube.com/watch?v=uM8oI4hqw8o");

      const search = page.getByRole("textbox", { name: /Pesquisar recomendações/i });
      await search.fill("WeTradeX");
      await page.locator('a[href="https://wetradex.group/invite/boss004"]').waitFor();
      await page.getByText("1 recomendações nesta seleção", { exact: true }).waitFor();
      await search.clear();

      await page.getByRole("button", { name: "Parcerias" }).click();
      await page.getByText("FPC Automatismos", { exact: true }).waitFor();
      await assertImageLoaded(page, "Logotipo FPC Automatismos");

      await page.getByRole("button", { name: "Curso" }).click();
      await page.getByText("Cripto Sem Atalhos", { exact: true }).waitFor();

      await page.getByRole("button", { name: "Ganha Mais" }).click();
      const bybit = page.locator('a[href="https://partner.bybit.eu/b/aff_59342_162579"]');
      await bybit.waitFor({ state: "visible" });
      const kraken = page.locator('a[href="https://invite.kraken.com/JDNW/5qluitj2"]');
      await kraken.waitFor({ state: "visible" });
      assert.equal(await bybit.evaluate((element) => element.previousElementSibling), null);
      assert.equal(await bybit.evaluate((element) => element.nextElementSibling?.getAttribute("href")), "https://invite.kraken.com/JDNW/5qluitj2");
      assert.equal(await kraken.getAttribute("target"), "_blank");
      assert.equal(await bybit.getAttribute("target"), "_blank");
      const rel = await bybit.getAttribute("rel");
      assert.match(rel || "", /noopener/);
      assert.match(rel || "", /noreferrer/);

      await page.getByRole("button", { name: "Novidades", exact: true }).click();
      await page.getByText("Robô", { exact: true }).waitFor();
      await page.getByText("Live", { exact: true }).waitFor();
      assert.equal(await page.getByRole("link", { name: "Ler o blogue" }).count(), 0);

      await page.getByRole("button", { name: "Notícias", exact: true }).click();
      const blog = page.getByRole("link", { name: "Ler o blogue" });
      await blog.waitFor({ state: "visible" });
      await page.getByRole("heading", { name: "CryptoCanadas" }).waitFor();
      assert.equal(await blog.getAttribute("href"), "https://crypto-moeda.blogspot.com/p/my-journey-into-cryptocurrencies.html");
      assert.equal(await blog.getAttribute("target"), "_blank");
      assert.match(await blog.getAttribute("rel"), /noreferrer/);
      assert.equal(await page.getByText("Robô", { exact: true }).count(), 0);

      // Seed existing progress in this isolated test context only.
      await page.evaluate(
        ({ key, saved }) => localStorage.setItem(key, JSON.stringify(saved)),
        { key, saved },
      );
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: "CONTINUAR" }).click();
      await page.getByRole("button", { name: "Começar o desafio" }).click();
      await page.waitForURL("**/app");
      await page.getByText("5,25", { exact: false }).first().waitFor();
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.getByText("5,25", { exact: false }).first().waitFor();
      assert.deepEqual(
        await page.evaluate((storageKey) => JSON.parse(localStorage.getItem(storageKey)), key),
        saved,
      );
      await page.screenshot({ path: `test-results/${name}-progress.png`, fullPage: true });

      await page.close();
      const directApp = await context.newPage();
      await directApp.goto("/app", { waitUntil: "domcontentloaded" });
      await directApp.getByRole("link", { name: "Capa", exact: true }).waitFor();
      await directApp.getByRole("button", { name: "Registar 1 €" }).click();
      const savingsForm = directApp.getByRole("dialog", { name: "Registar poupança" });
      const amount = savingsForm.getByLabel("Quanto poupaste?");
      assert.equal(await amount.inputValue(), "1");
      await amount.fill("1,555");
      await savingsForm.getByRole("button", { name: "Guardar poupança" }).click();
      await savingsForm.getByRole("alert").getByText(/até duas casas decimais/).waitFor();
      await amount.fill("1,50");
      await savingsForm.getByRole("button", { name: "Guardar poupança" }).click();
      await directApp.getByText("6,75", { exact: false }).first().waitFor();
      await directApp.reload({ waitUntil: "domcontentloaded" });
      await directApp.getByText("6,75", { exact: false }).first().waitFor();
      const gridSearch = directApp.getByRole("textbox", { name: "Procurar número" });
      await gridSearch.fill("500");
      await directApp.getByRole("button", { name: "500 euros — por concluir" }).waitFor();
      assert.equal(new URL(directApp.url()).pathname, "/app");
      await context.close();
      console.log(
        `PASS ${name}: capa/imagem, boas-vindas/vídeo e ligação da música, recomendações/categorias, link Bybit, progresso preservado, reload e acesso direto /app`,
      );
    } finally {
      await browser.close();
    }
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
