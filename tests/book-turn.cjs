const { chromium, webkit, devices } = require("playwright");
const assert = require("node:assert/strict");
const baseURL = process.env.TEST_BASE_URL || "http://localhost:5173";
const corner = (page) => page.getByRole("button", { name: "Virar a página", exact: true });

(async () => {
  const hasWebkit = process.env.TEST_WEBKIT === "1";
  for (const [name, engine, viewport, reducedMotion] of [
    ["telemóvel", chromium, { width: 390, height: 844 }, "no-preference"],
    ["compacto", chromium, { width: 320, height: 568 }, "reduce"],
    ["desktop", chromium, { width: 1280, height: 800 }, "no-preference"],
    ...(hasWebkit ? [["iPhone WebKit", webkit, devices["iPhone 13"].viewport, "no-preference"]] : []),
  ]) {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage({ baseURL, viewport, reducedMotion });
      page.setDefaultTimeout(4500);
      await page.route(url => url.pathname.endsWith("/rest/v1/profiles"), route => route.fulfill({ json: [] }));
      await page.route(url => url.pathname.includes("/auth/v1/"), route => route.abort());
      await page.addInitScript(() => {
        window.turns = [];
        document.addEventListener("animationstart", event => {
          if (event.animationName !== "book-turn") return;
          const animation = event.target.getAnimations().find(a => a.animationName === "book-turn");
          const keyframes = animation.effect.getKeyframes();
          const last = keyframes[keyframes.length - 1];
          window.turns.push({
            path: location.pathname,
            duration: animation.effect.getTiming().duration,
            rotation: Number(last.transform.match(/rotateY\((-?[\d.]+)deg\)/)?.[1]),
          });
        });
      });
      const step = async (control, from, to) => {
        await control.waitFor();
        await corner(page).waitFor();
        if (from === "/" || from === "/boas-vindas") await corner(page).scrollIntoViewIfNeeded();
        const bounds = await corner(page).boundingBox();
        assert.ok(bounds && bounds.x + bounds.width / 2 > viewport.width / 2);
        assert.ok(bounds && bounds.y + bounds.height > viewport.height * .8);
        const before = await page.evaluate(() => window.turns.length);
        await control.click();
        await page.waitForURL(url => url.pathname === to);
        await page.locator(`[data-book-route="${to}"]`).waitFor();
        const after = await page.evaluate(start => window.turns.slice(start), before);
        if (reducedMotion === "reduce") {
          assert.deepEqual(after, []);
        } else {
          assert.deepEqual(after.map(turn => turn.path), [from]);
          assert.ok(after[0].duration >= 800, `A viragem durou apenas ${after[0].duration} ms`);
          assert.ok(Math.abs(after[0].rotation) <= 35, `Rotação demasiado grande: ${after[0].rotation}°`);
        }
      };
      await page.goto("/");
      await step(corner(page), "/", "/boas-vindas");
      await step(page.getByRole("button", { name: "Começar o desafio", exact: true }), "/boas-vindas", "/app");
      await page.getByRole("button", { name: "Recomendações", exact: true }).waitFor();
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await step(corner(page), "/app", "/recomendacoes");
      await step(corner(page), "/recomendacoes", "/app");
      await step(page.getByRole("button", { name: "Recomendações", exact: true }), "/app", "/recomendacoes");
      await page.goBack();
      await page.waitForURL(url => url.pathname === "/app");
      if (reducedMotion !== "reduce") {
        await page.locator(".book-navigation-entering").waitFor();
      }
      await page.goto("/ranking");
      await step(corner(page), "/ranking", "/auth");
      await step(corner(page), "/auth", "/ranking");
      await step(page.getByRole("link", { name: "Entrar no ranking", exact: true }), "/ranking", "/auth");
      await step(page.getByRole("link", { name: "Voltar ao desafio", exact: true }), "/auth", "/app");
      console.log("PASS", name, "6 páginas; canto inferior, links, voltar e movimento reduzido");
    } finally { await browser.close(); }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
