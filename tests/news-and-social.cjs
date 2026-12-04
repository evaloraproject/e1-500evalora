const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const root = process.env.TEST_BASE_URL || "http://localhost:5173";
const output = process.env.NEWS_SCREENSHOTS;
const socials = [
  ["Facebook", "facebook", "https://www.facebook.com/evalora.project/"],
  ["Instagram", "instagram", "https://www.instagram.com/evaloraproject/"],
  ["X", "x", "https://x.com/EvaloraProject"],
  ["TikTok", "tiktok", "https://www.tiktok.com/@evaloraproject"],
  ["Threads", "threads", "https://www.threads.net/@evaloraproject"],
  ["YouTube", "youtube", "https://www.youtube.com/@EvaloraProject"],
  ["Signal", "signal", "https://signal.me/#eu/0H-aI9E5R91q8-Z5YGLR1-q6sYdhxdX0SNXMWjdrg005UF2kti1FiIb1PeDZp46s"],
];

(async () => {
  const b = await chromium.launch();
  try {
    for (const [width,height,size] of [[390,844,"telemovel"],[320,568,"compacto"],[1280,800,"desktop"]]) {
      const ctx = await b.newContext({ viewport: {width,height}, reducedMotion:"reduce" });
      await ctx.route(u => u.origin !== root, route => route.fulfill({ contentType:"text/html", body:"<title>Destino verificado localmente</title>" }));
      const p = await ctx.newPage();
      p.setDefaultTimeout(5000);
      await p.goto(root + "/recomendacoes");
      await p.locator("button.book-page-corner:not([disabled])").waitFor();
      const names = await p.getByRole("region", {name:"Categorias de recomendações"}).getByRole("button").allTextContents();
      assert.deepEqual(names, ["Ganha Mais","Parcerias","Vendas","Novidades"]);
      await p.getByRole("button", {name:"Novidades",exact:true}).click();
      const region = p.getByRole("region",{name:"Novidades",exact:true});
      const logo = region.getByRole("img", {name:"Logótipo oficial da E-VALORA",exact:true});
      const toggle = region.getByRole("button", {name:"Mostrar ou ocultar o logótipo da E-VALORA",exact:true});
      await region.waitFor();
      assert.equal(await logo.count(),0);
      assert.equal(await toggle.getAttribute("aria-expanded"),"false");
      await region.getByText("Robô", {exact:true}).waitFor();
      await region.getByText("Live", {exact:true}).waitFor();
      assert.equal(await region.getByRole("link").count(),0);
      if (output && size === "telemovel") await p.screenshot({path:output+"/novidades-por-revelar.png",animations:"disabled",fullPage:true});
      await toggle.focus();
      await p.keyboard.press("Enter");
      assert.equal(await toggle.getAttribute("aria-expanded"),"true");
      await logo.evaluate(el => el.decode());
      assert.equal(await logo.getAttribute("src"),"/brand/e-valora-logotipo-oficial.jpeg");
      if (output && size === "telemovel") {
        await p.locator("h1").click();
        await p.screenshot({path:output+"/novidades-revelado.png",animations:"disabled",fullPage:true});
      }
      await toggle.click();
      assert.equal(await logo.count(), 0);
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      assert.equal(await p.getByRole("button",{name:"Virar a página",exact:true}).count(),1);
      const nav = p.getByRole("region",{name:"Redes sociais da E-VALORA"});
      for (const tab of names) {
        const button = p.getByRole("button", {name:tab,exact:true});
        await button.click();
        assert.equal(await button.getAttribute("aria-pressed"), "true");
        await nav.getByRole("link", {name:"YouTube",exact:true}).waitFor();
        assert.equal(await nav.getByRole("link").count(), socials.length);
        assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      }
      for (const [name,slug,url] of socials) {
        const link = nav.getByRole("link",{name,exact:true});
        assert.equal(await link.getAttribute("href"),"/social/"+slug);
        assert.equal(await link.getAttribute("target"),"_blank");
        if (size === "telemovel") {
          const [popup] = await Promise.all([p.waitForEvent("popup"), link.click()]);
          await popup.waitForURL(actual => actual.href === url);
          await popup.close();
        }
      }
      await p.getByRole("button", {name:"Vendas",exact:true}).click();
      await p.getByRole("link", {name:"Ver curso na Hotmart",exact:true}).waitFor();
      console.log("PASS", size, "aba Novidades, logótipo original, rato e teclado, Robô/Live inativos e seis redes preservadas e YouTube nas quatro abas");
      await ctx.close();
    }
  } finally { await b.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
