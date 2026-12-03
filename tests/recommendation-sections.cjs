const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const root = process.env.TEST_BASE_URL || "http://localhost:5173";
const dest = process.env.RECS_SCREENSHOTS;
const sale = "https://go.hotmart.com/A106493197I?dp=1&redirectionUrl=https%3A%2F%2Fhotmart.com%2Fpt-br%2Fmarketplace%2Fprodutos%2Fcripto-sem-atalhos%2FE103810532V";
const sizes = [[390,844,"telemovel"],[320,568,"compacto"],[1280,800,"desktop"]];

(async () => {
  const b = await chromium.launch();
  try {
    for (const [width,height,name] of sizes) {
      const p = await b.newPage({ viewport: {width,height}, reducedMotion:"reduce" });
      p.setDefaultTimeout(5000);
      await p.route(url => url.origin !== root, route => route.abort());
      await p.goto(root + "/recomendacoes");
      const heading = label => p.getByRole("heading", {name:label, exact:true});
      const btn = label => p.getByRole("button", {name:label, exact:true});
      const link = label => p.getByRole("link", {name:label, exact:true});
      const noOverflow = () => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
      const artwork = async (label, file) => {
        const image = p.getByRole("img", {name:label, exact:true});
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(el => el.decode());
        assert.equal(await image.getAttribute("src"), file);
        await p.evaluate(() => window.scrollTo(0,0));
      };
      await heading("Recomendações").waitFor();
      await p.locator("button.book-page-corner:not([disabled])").waitFor();
      const commonLinks = {};
      for (const category of ["Ganha Mais","Parcerias","Vendas"]) {
        await btn(category).click();
        assert.equal(await btn(category).getAttribute("aria-pressed"), "true");
        commonLinks[category] = await p.locator("main a[href]").evaluateAll(as => as.map(a => a.getAttribute("href")).filter(a => !a.startsWith("/")).sort());
      }
      if (process.env.RECS_BASELINES) assert.deepEqual(commonLinks, JSON.parse(fs.readFileSync(process.env.RECS_BASELINES,"utf8")));
      await btn("Parcerias").click();
      await heading("Parcerias").waitFor();
      await heading("Montepio").waitFor();
      await heading("FPC Automatismos").waitFor();
      assert.equal(await link("Email à E-VALORA").getAttribute("href"),"mailto:evalora.project@gmail.com");
      assert.equal(await link("Email à FPC Automatismos").getAttribute("href"),"mailto:geral.fpcautomatismos@gmail.com");
      assert.equal(await link("Ligar à FPC Automatismos").getAttribute("href"),"tel:910978662");
      await artwork("Logotipo Montepio", "/recomendacoes-media/banco-montepio.png");
      await artwork("Logotipo FPC Automatismos","/fpc-automatismos.png");
      assert.equal(await noOverflow(), true);
      assert.equal(await btn("Virar a página").count(), 1);
      if (dest && name !== "compacto") await p.screenshot({animations:"disabled",path:dest+"/parcerias-"+name+".png"});
      const search = p.getByRole("textbox",{name:/Pesquisar recomendações/});
      await search.fill("FPC");
      assert.equal(await heading("Montepio").count(),0);
      await heading("FPC Automatismos").waitFor();

      await btn("Vendas").click();
      await heading("Vendas").waitFor();
      await heading("Cripto Sem Atalhos").waitFor();
      assert.equal(await search.inputValue(),"");
      assert.equal(await link("Ver curso na Hotmart").getAttribute("href"),sale);
      assert.equal(await link("Ver curso na Hotmart").getAttribute("target"),"_blank");
      await artwork("Capa do curso Cripto Sem Atalhos","/recomendacoes-media/cripto-sem-atalhos.webp");
      assert.equal(await noOverflow(), true);
      assert.equal(await btn("Virar a página").count(),1);
      if (dest && name !== "compacto") await p.screenshot({animations:"disabled",path:dest+"/vendas-"+name+".png"});
      await btn("Ganha Mais").click();
      await search.fill("Manie");
      await p.locator('a[href^="https://manie.pt/referral/"]').waitFor();
      await btn("Virar a página").click();
      await p.waitForURL("**/app");
      console.log("PASS",name,"Parcerias, Vendas, 3 imagens, contactos, link do curso, pesquisa e retorno");
      await p.close();
    }
  } finally { await b.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
