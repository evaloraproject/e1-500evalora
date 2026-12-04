const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const root = process.env.TEST_BASE_URL || "http://localhost:5173";
const output = process.env.GIFT_SCREENSHOTS;
const paths = ["/", "/boas-vindas", "/app", "/ranking", "/auth", "/recomendacoes"];

(async () => {
  const b = await chromium.launch();
  try {
    for (const width of [320, 390, 1280]) {
      const ctx = await b.newContext({ viewport: { width, height: 844 }, reducedMotion: "reduce" });
      await ctx.route(u => u.origin !== root, r => r.abort());
      const p = await ctx.newPage();
      const gift = p.getByRole("button", { name: "Recomendações", exact: true });
      const more = p.getByRole("button", { name: "Ganha Mais", exact: true });
      for (const [i, path] of paths.entries()) {
        await p.goto(root + path);
        await gift.waitFor();
        await p.waitForFunction(() => !document.querySelector(".book-recommendations-shortcut")?.disabled);
        assert.equal(await gift.innerText(), "");
        assert.equal(await p.getByRole("navigation", { name: "Navegação principal" }).getByRole("link", { name: "Recomendações", exact: true }).count(), 0);
        const box = await gift.boundingBox();
        assert.equal(box.width, 48);
        assert.equal(box.height, 48);
        assert.equal(box.x, 12);
        assert.equal(box.y + box.height, 832);
        const book = p.getByRole("button", { name: "Virar a página", exact: true });
        const corner = await book.boundingBox();
        assert.ok(box.x + box.width < corner.x, "presente e dobra devem ficar separados");
        if (path === "/app") {
          await p.getByRole("button", { name: "Registar 1 €", exact: true }).waitFor();
          await p.evaluate(() => window.scrollTo(0, 420));
          assert.equal((await gift.boundingBox()).y, box.y);
          await p.evaluate(() => window.scrollTo(0, 0));
        }
        if (output && width === 390 && ["/", "/boas-vindas", "/app"].includes(path)) {
          await p.screenshot({ path: output + "/pagina-" + i + ".png", animations: "disabled" });
        }
        if (path === "/recomendacoes") {
          const tab = p.getByRole("button", { name: "Vendas", exact: true });
          await tab.click();
          assert.equal(await tab.getAttribute("aria-pressed"), "true");
          await p.evaluate(() => window.scrollTo(0, 220));
          await gift.focus();
          await p.keyboard.press("Enter");
        } else {
          await gift.click();
        }
        await p.waitForURL(u => u.pathname === "/recomendacoes");
        await more.waitFor();
        assert.equal(await more.getAttribute("aria-pressed"), "true");
        if (path === "/recomendacoes") assert.equal(await p.evaluate(() => scrollY), 0);
        if (output && width === 390 && path === "/recomendacoes") {
          await p.screenshot({ path: output + "/pagina-3.png", animations: "disabled" });
        }
      }
      console.log("PASS", width, "seis páginas, atalho único, fixo, e abertura de Ganha Mais");
      await ctx.close();
    }
  } finally { await b.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
