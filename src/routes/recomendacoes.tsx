import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { RECOMMENDATIONS_RESET_EVENT } from "@/components/BookNavigation";
import {
  ArrowLeft,
  BookOpen,
  Newspaper,
  ExternalLink,
  Gift,
  Handshake,
  Link2,
  LineChart,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  ScanLine,
  Search,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SocialLinks } from "@/components/SocialLinks";

export const Route = createFileRoute("/recomendacoes")({
  head: () => ({
    meta: [
      { title: "Evalora Zero" },
      {
        name: "description",
        content:
          "Descobre as apps, parcerias e produtos recomendados para te ajudar a completar o desafio 1 → 500 sem gastar dinheiro do teu bolso.",
      },
      { property: "og:title", content: "Evalora Zero" },
      {
        property: "og:description",
        content:
          "Apps, parcerias e produtos recomendados para ganhar bónus e completar o desafio de poupança 1 → 500.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Recomendacoes,
});

function logoUrl(domain: string) {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
}

type Category = "vendas" | "parcerias" | "ganha-mais";
type RecommendationTab = Category | "novidades" | "noticias" | "futuro" | "phoenix";

type Offer = {
  name: string;
  domain: string;
  description: string;
  url: string;
  whatsapp?: string;
  phone?: string;
  logo?: string;
  cover?: string;
  tag: string;
  category: Category;
};

const OFFERS: Offer[] = [
  // Vendas
  {
    name: "Cripto Sem Atalhos",
    domain: "hotmart.com",
    cover: "/recomendacoes-media/cripto-sem-atalhos.webp",
    description:
      "Aprende os fundamentos de Bitcoin, dos mercados de criptoativos e da gestão de risco.",
    url: "https://go.hotmart.com/A106493197I?dp=1&redirectionUrl=https%3A%2F%2Fhotmart.com%2Fpt-br%2Fmarketplace%2Fprodutos%2Fcripto-sem-atalhos%2FE103810532V",
    tag: "Curso",
    category: "vendas",
  },

  // Parcerias
  {
    name: "Montepio",
    domain: "montepio.pt",
    logo: "/recomendacoes-media/banco-montepio.png",
    description:
      "Queres saber mais sobre o crédito à habitação do Banco Montepio? Pede informações à E-VALORA.",
    url: "mailto:evalora.project@gmail.com",
    tag: "Habitação",
    category: "parcerias",
  },
  {
    name: "FPC Automatismos",
    domain: "fpcautomatismos.pt",
    description:
      "Automatismos, conforto e segurança para a tua casa ou empresa. Soluções inteligentes em portões, estores e sistemas de automação.",
    url: "mailto:geral.fpcautomatismos@gmail.com",
    phone: "tel:910978662",
    logo: "/fpc-automatismos.png",
    tag: "Parceria",
    category: "parcerias",
  },

  // Ganha Mais
  {
    name: "Muse",
    domain: "muse.ai",
    description:
      "Experimenta o Muse, um agente de IA pessoal. Resgata o código 1PF7KD nas Definições no prazo de 48 horas após a adesão para recebermos 1 mil milhões de tokens do Muse.",
    url: "https://muse.ai/join",
    tag: "Convite",
    category: "ganha-mais",
  },
  {
    name: "Bybit",
    domain: "bybit.eu",
    logo: "/recomendacoes-media/logos/bybit.webp",
    description: "Trade crypto. Até $100 de bónus ao registares-te e fazeres trade.",
    url: "https://partner.bybit.eu/b/aff_59342_162579",
    tag: "Crypto",
    category: "ganha-mais",
  },
  {
    name: "Kraken",
    domain: "kraken.com",
    logo: "https://assets-cms.kraken.com/images/51n36hrp/facade/9158ef90c38687a470f552c9a2275ec5318765be-540x160.png?fit=min&w=1536",
    description: "Ligação de convite para abrir conta. Bónus não confirmado para Portugal.",
    url: "https://invite.kraken.com/JDNW/5qluitj2",
    tag: "Convite",
    category: "ganha-mais",
  },
  {
    name: "Manie",
    domain: "manie.pt",
    logo: "/recomendacoes-media/logos/manie.webp",
    description: "Conhece a Manie através do link de convite da E-VALORA.",
    url: "https://manie.pt/referral/SDH5GQ5J",
    tag: "Poupança",
    category: "ganha-mais",
  },
  {
    name: "UpRock",
    domain: "uprock.com",
    logo: "/recomendacoes-media/logos/uprock.webp",
    description: "Conhece a UpRock através do link de convite da E-VALORA.",
    url: "https://link.uprock.com/i/ffa0b8d6",
    tag: "Convite",
    category: "ganha-mais",
  },
  {
    name: "deshawai.com",
    domain: "deshawai.com",
    logo: "/recomendacoes-media/logos/deshawai.webp",
    description: "Acede à plataforma através deste link de convite.",
    url: "https://deshawai.com/reg?tid=N2DXLR",
    tag: "Convite",
    category: "ganha-mais",
  },
  {
    name: "timihqs.com",
    domain: "timihqs.com",
    logo: "/recomendacoes-media/logos/timi.png",
    description: "Acede à plataforma através deste link de convite.",
    url: "https://timihqs.com/#/pages/login/registerView?code=dx4evu",
    tag: "Convite",
    category: "ganha-mais",
  },
  {
    name: "WeTradeX",
    domain: "wetradex.group",
    logo: "/recomendacoes-media/logos/wetradex.webp",
    description: "Acede à plataforma através deste link de convite.",
    url: "https://wetradex.group/invite/boss004",
    tag: "Convite",
    category: "ganha-mais",
  },
  {
    name: "Scramble",
    domain: "scrambleup.com",
    logo: "/recomendacoes-media/logos/scramble.webp",
    description: "Acede à plataforma através deste link de convite.",
    url: "https://scrambleup.com/?ref=3d24a39b",
    tag: "Convite",
    category: "ganha-mais",
  },
  {
    name: "TradingView",
    domain: "tradingview.com",
    logo: "/tradingview.png",
    description: "Gráficos, alertas e ferramentas de análise de mercados. Consulta os planos através deste link.",
    url: "https://br.tradingview.com/pricing/?share_your_love=pacifiedUser16507",
    tag: "Trading",
    category: "ganha-mais",
  },
  {
    name: "Crypto.com",
    domain: "crypto.com",
    logo: "/recomendacoes-media/logos/crypto-com.webp",
    description: "Cartão, app de crypto e recompensas diárias.",
    url: "https://crypto.com/app/537dque64w",
    tag: "Crypto",
    category: "ganha-mais",
  },
  {
    name: "MEXC",
    domain: "mexc.com",
    logo: "/recomendacoes-media/logos/mexc.webp",
    description: "Exchange de crypto com bónus de referido.",
    url: "https://s.mexc.com/referral/Z55YgTiyy3",
    tag: "Crypto",
    category: "ganha-mais",
  },
  {
    name: "Krak",
    domain: "krak.app",
    logo: "/recomendacoes-media/logos/krak.webp",
    description: "Pagamentos instantâneos. Usa a Kraktag @boss004 e ganhamos €10.",
    url: "https://krak.app/@boss004",
    tag: "Pagamentos",
    category: "ganha-mais",
  },
  {
    name: "Coinbase",
    domain: "coinbase.com",
    logo: "/recomendacoes-media/logos/coinbase.webp",
    description: "Compra e vende crypto de forma simples e segura.",
    url: "https://coinbase.com/join/QAFD2LJ?src=ios-link",
    tag: "Crypto",
    category: "ganha-mais",
  },
  {
    name: "Interlink Labs",
    domain: "interlinklabs.ai",
    logo: "/recomendacoes-media/logos/interlink.webp",
    description: "Plataforma com código de referido 21798901.",
    url: "https://interlinklabs.ai/21798901",
    tag: "Outros",
    category: "ganha-mais",
  },
  {
    name: "Revolut",
    domain: "revolut.com",
    logo: "/recomendacoes-media/logos/revolut.webp",
    description: "Junta-te a mais de 75 milhões de utilizadores. Bónus ao registares-te.",
    url: "https://revolut.com/referral/?referral-code=andr90qci!AUG1-26-AR&geo-redirect",
    tag: "Banco",
    category: "ganha-mais",
  },
  {
    name: "WEEX",
    domain: "weex.com",
    logo: "/recomendacoes-media/logos/weex.webp",
    description: "Plataforma de criptoativos. Link de referido; condições e disponibilidade dependem da região. Os criptoativos envolvem risco.",
    url: "https://weex.com/register?vipCode=53iso",
    tag: "Crypto",
    category: "ganha-mais",
  },
  {
    name: "375go",
    domain: "375.ai",
    logo: "/recomendacoes-media/logos/375go.webp",
    description: "Ganha recompensas por reportar a qualidade da rede. Código 4QJu47CA2fnXkNYWRGaeQd.",
    url: "https://app.375.ai/auth?invitation_code=4QJu47CA2fnXkNYWRGaeQd",
    tag: "Outros",
    category: "ganha-mais",
  },
  {
    name: "Robinhood",
    domain: "robinhood.com",
    logo: "/recomendacoes-media/logos/robinhood.webp",
    description: "Recebe 10 € em crypto ao criares conta e depositares 10 €.",
    url: "https://join.robinhood.com/eu_crypto/andrea-ab661f0/",
    tag: "Crypto",
    category: "ganha-mais",
  },
  {
    name: "XTB",
    domain: "xtb.com",
    logo: "/recomendacoes-media/logos/xtb.webp",
    description: "Plataforma de trading com ações, ETFs e crypto. Abre conta com este link de referido.",
    url: "https://app.xtb.com/Q4np/raf?af_no_preview=1&pid=raf&deep_link_value=https%3A%2F%2Fxstation5.xtb.com%2F%23%2Fdeeplink%2FrafReceive%3Fc%3Draf%26code%3DUoCUJA6RXTJhpjMdIgMp8RyQP2s8ufF1",
    tag: "Trading",
    category: "ganha-mais",
  },
  {
    name: "Trade Republic",
    domain: "traderepublic.com",
    logo: "/recomendacoes-media/logos/trade-republic.webp",
    description: "A forma mais inteligente de investir, gastar e fazer transferências. Cria conta pelo link e garante o teu bónus de boas-vindas.",
    url: "https://refnocode.trade.re/r13nv0mf",
    tag: "Invest",
    category: "ganha-mais",
  },
  {
    name: "Coinvest",
    domain: "coinvest.liquid.trade",
    logo: "/recomendacoes-media/logos/coinvest.svg",
    description: "Plataforma de trading e investimento. Abre conta com este link de referido.",
    url: "https://coinvest.liquid.trade",
    tag: "Trading",
    category: "ganha-mais",
  },
  {
    name: "CloudMineCrypto",
    domain: "cloudminecrypto.com",
    logo: "/recomendacoes-media/logos/cloudminecrypto.webp",
    description:
      "Mineração de Bitcoin: coleta recompensas em BTC. Usa o código 4m9eLk41X3JRX1MN — os dois recebemos bónus de indicação.",
    url: "https://cloudminecrypto.com/?invite_code=4m9eLk41X3JRX1MN",
    tag: "Crypto",
    category: "ganha-mais",
  },
  {
    name: "MetaMask Rewards",
    domain: "metamask.io",
    logo: "/recomendacoes-media/logos/metamask.webp",
    description: "Carteira crypto com programa de recompensas. Código de referido 4RY7N1.",
    url: "https://link.metamask.io/rewards?referral=4RY7N1",
    tag: "Crypto",
    category: "ganha-mais",
  },
  {
    name: "Coinbase One",
    domain: "coinbase.com",
    logo: "/recomendacoes-media/logos/coinbase.webp",
    description: "Subscreve o Coinbase One e ganha vantagens extra em crypto.",
    url: "https://coin.onelink.me/ePJg/h3mf96d7",
    tag: "Crypto",
    category: "ganha-mais",
  },
  {
    name: "DeNet Storage & Watcher Node",
    domain: "denet.app",
    logo: "/recomendacoes-media/logos/denet.webp",
    description:
      "Protocolo de armazenamento descentralizado. Instala a app móvel DeNet Storage & Watcher Node, protege a rede com o teu telemóvel e ganha recompensas. Código de referido 0xa3d46a89790a3bd609f808170c16c17798477c02.",
    url: "https://links.denet.app/mobile?referrer=0xa3d46a89790a3bd609f808170c16c17798477c02",
    tag: "Outros",
    category: "ganha-mais",
  },
];

const TABS: { id: RecommendationTab; label: string; icon: React.ElementType; description: string; to?: "/futuro" | "/sinais" }[] = [
  {
    id: "ganha-mais",
    label: "Zero",
    icon: TrendingUp,
    description: "Plataformas e ligações de convite. As condições variam por serviço e país.",
  },
  {
    id: "futuro",
    label: "Futuro",
    icon: Rocket,
    description: "Evalora Futuro — novidades em breve.",
    to: "/futuro",
  },
  {
    id: "phoenix",
    label: "Phoenix",
    icon: LineChart,
    description: "Evalora Phoenix — análises e sinais.",
    to: "/sinais",
  },
  {
    id: "parcerias",
    label: "Parcerias",
    icon: Handshake,
    description: "Conhece os parceiros e escolhe como entrar em contacto.",
  },
  {
    id: "vendas",
    label: "Curso",
    icon: ShoppingBag,
    description: "Explora os cursos recomendados pela E-VALORA.",
  },
  {
    id: "novidades",
    label: "Novidades",
    icon: Sparkles,
    description: "O que está em preparação.",
  },
  {
    id: "noticias",
    label: "Notícias",
    icon: Newspaper,
    description: "Blogue CryptoCanadas",
  },
];

function OfferCard({ offer }: { offer: Offer }) {
  const logoSrc = offer.logo || logoUrl(offer.domain);
  const [logoUnavailable, setLogoUnavailable] = useState(false);
  const header = (
    <div className="flex items-center gap-3">
      {logoUnavailable ? (
        <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg border border-border bg-secondary text-muted-foreground">
          <Link2 className="size-4" />
        </span>
      ) : (
        <img
          src={logoSrc}
          alt={`Logotipo ${offer.name}`}
          className="size-8 shrink-0 rounded-lg bg-white/90 object-contain p-0.5"
          width={32}
          height={32}
          loading="lazy"
          onError={() => setLogoUnavailable(true)}
        />
      )}
      <div className="min-w-0 flex-1">
        <span className="text-sm font-semibold text-foreground">{offer.name}</span>
        <span className="ml-2 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          {offer.tag}
        </span>
      </div>
    </div>
  );

  return (
    <a
      href={offer.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between rounded-2xl border border-border bg-card p-3.5 transition-colors sm:p-4 hover:border-primary/40 hover:bg-card/80"
    >
      <div className="min-w-0 flex-1">
        {header}
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">{offer.description}</p>
      </div>
      <ExternalLink className="ml-3 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
    </a>
  );
}

const detailCardStyle = "flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/40";
const detailActionStyle = "min-h-10 rounded-full";

function PartnerCard({ offer }: { offer: Offer }) {
  const name = offer.name === "Montepio" ? "E-VALORA" : offer.name;
  return (
    <article className={`${detailCardStyle} p-3.5 sm:p-4`}>
      <div className="flex items-center gap-3">
        {offer.logo && (
          <img
            src={offer.logo}
            alt={`Logotipo ${offer.name}`}
            width={44}
            height={44}
            className="size-11 shrink-0 rounded-lg bg-white/90 object-contain p-0.5"
          />
        )}
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">{offer.tag}</p>
          <h3 className="text-sm font-bold text-foreground">{offer.name}</h3>
        </div>
      </div>
      <p className="mb-3 mt-2 text-xs leading-relaxed text-muted-foreground">{offer.description}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        <Button asChild size="sm" variant="outline" className={detailActionStyle}>
          <a href={offer.url} target="_blank" rel="noopener noreferrer" aria-label={`Email à ${name}`}>
            <Mail aria-hidden="true" className="size-3.5" />
            {offer.name === "Montepio" ? "Email à E-VALORA" : "Email"}
          </a>
        </Button>
        {offer.phone && (
          <Button asChild size="sm" className={detailActionStyle}>
            <a href={offer.phone} aria-label={`Ligar à ${offer.name}`}>
              <Phone aria-hidden="true" className="size-3.5" />
              Ligar
            </a>
          </Button>
        )}
        {offer.whatsapp && (
          <Button asChild size="sm" className={detailActionStyle}>
            <a href={offer.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp de ${offer.name}`}>
              <MessageCircle aria-hidden="true" className="size-3.5" />
              WhatsApp
            </a>
          </Button>
        )}
      </div>
    </article>
  );
}

function SaleCard({ offer }: { offer: Offer }) {
  return (
    <article className={detailCardStyle}>
      {offer.cover && (
        <img
          src={offer.cover}
          alt={`Capa do curso ${offer.name}`}
          width={800}
          height={533}
          className="mx-auto max-h-40 w-full border-b border-border bg-black object-contain sm:max-h-48"
        />
      )}
      <div className="p-3.5 sm:p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">{offer.tag} · Hotmart</p>
        <h3 className="mt-1 text-base font-bold text-foreground">{offer.name}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{offer.description}</p>
        <Button asChild size="sm" className={`${detailActionStyle} mt-3`}>
          <a href={offer.url} target="_blank" rel="noopener noreferrer">
            Ver curso na Hotmart
            <ExternalLink aria-hidden="true" className="size-3.5" />
          </a>
        </Button>
      </div>
    </article>
  );
}

function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function NewsPanel() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section aria-labelledby="news-title" className="mx-auto mt-4 w-full max-w-xl">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <h2 id="news-title" className="text-base font-bold text-foreground">Novidades</h2>
        <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">
          Em preparação
        </span>
      </div>
      <button
        type="button"
        aria-label="Mostrar ou ocultar o logótipo da E-VALORA"
        aria-expanded={revealed}
        aria-controls="news-screen"
        onClick={() => setRevealed((value) => !value)}
        className="group grid w-full overflow-hidden rounded-2xl border border-primary/30 bg-black text-foreground transition-colors hover:border-primary/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span id="news-screen" className="grid min-h-48 place-items-center p-4 sm:min-h-56">
          {revealed ? (
            <img
              src="/brand/e-valora-logotipo-oficial.jpeg"
              width={1254}
              height={1254}
              alt="Logótipo oficial da E-VALORA"
              className="size-40 object-contain sm:size-48"
            />
          ) : (
            <span className="flex flex-col items-center gap-3">
              <span className="grid size-12 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                <ScanLine aria-hidden="true" className="size-5" />
              </span>
              <span className="text-sm font-semibold">Toca para revelar o logótipo</span>
            </span>
          )}
        </span>
      </button>
      <ul aria-label="Funcionalidades em preparação" className="mt-3 flex flex-wrap justify-center gap-2">
        {["Robô", "Live"].map((item) => (
          <li key={item} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function BlogPanel() {
  return (
    <section aria-labelledby="blog-tab-title" className="mx-auto mt-4 w-full max-w-xl">
      <h2 id="blog-tab-title" className="mb-2.5 text-base font-bold text-foreground">Notícias</h2>
      <article className="rounded-2xl border border-primary/25 bg-card p-4">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
            <BookOpen aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <span className="text-[11px] font-medium text-muted-foreground">Blogue externo · Em inglês</span>
            <h3 className="text-sm font-bold text-foreground">CryptoCanadas</h3>
            <p className="mt-1 text-xs text-muted-foreground">Um percurso pessoal pelo Bitcoin e pelas criptomoedas.</p>
            <a
              href="https://crypto-moeda.blogspot.com/p/my-journey-into-cryptocurrencies.html"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg text-xs font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Ler o blogue <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
      </article>
      <article className="mt-3 rounded-2xl border border-primary/25 bg-card p-4">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
            <BookOpen aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <span className="text-[11px] font-medium text-muted-foreground">Blogue externo · Em inglês</span>
            <h3 className="text-sm font-bold text-foreground">A minha jornada nas criptomoedas</h3>
            <p className="mt-1 text-xs text-muted-foreground">Como comecei no mundo das criptomoedas e porque acredito nelas — Bitcoin, Ethereum e mais, explicado de forma simples.</p>
            <a
              href="https://crypto-moeda.blogspot.com/p/my-journey-into-cryptocurrencies.html"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg text-xs font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Ler o artigo <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}

function Recomendacoes() {
  const [activeTab, setActiveTab] = useState<RecommendationTab>("ganha-mais");
  const [search, setSearch] = useState("");
  useEffect(() => {
    const reset = () => {
      setActiveTab("ganha-mais");
      setSearch("");
    };
    window.addEventListener(RECOMMENDATIONS_RESET_EVENT, reset);
    return () => window.removeEventListener(RECOMMENDATIONS_RESET_EVENT, reset);
  }, []);

  const searchTerm = normalizeSearch(search.trim());
  const filteredOffers = OFFERS.filter(
    ({ category, name, description, tag }) =>
      category === activeTab && normalizeSearch(`${name} ${description} ${tag}`).includes(searchTerm),
  );
  const TAG_PRIORITY: Record<string, number> = {
    "Poupança": 0,
    Banco: 1,
    Pagamentos: 2,
    Convite: 3,
    Outros: 4,
    Invest: 5,
    Trading: 6,
    Crypto: 7,
  };
  const activeOffers =
    activeTab === "ganha-mais"
      ? [...filteredOffers].sort(
          (a, b) => (TAG_PRIORITY[a.tag] ?? 4) - (TAG_PRIORITY[b.tag] ?? 4),
        )
      : filteredOffers;
  const activeTabInfo = TABS.find((tab) => tab.id === activeTab) ?? TABS[0];
  const isOffers = activeTab === "ganha-mais";
  const count = activeOffers.length;
  const countLabel = activeTab === "parcerias"
    ? count === 1 ? "1 parceiro" : `${count} parceiros`
    : activeTab === "vendas"
      ? count === 1 ? "1 curso" : `${count} cursos`
      : `${count} recomendações nesta seleção`;

  return (
    <main className="mx-auto min-h-screen w-full max-w-md px-5 py-6 md:max-w-3xl md:px-8 lg:max-w-5xl lg:px-10 safe-bottom">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <Link
          to="/app"
          className="inline-flex min-h-10 items-center text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft aria-hidden="true" className="mr-1.5 size-4" />
          Voltar ao desafio
        </Link>
        <a
          href="https://www.youtube.com/watch?v=uM8oI4hqw8o"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ouvir música recomendada no YouTube (abre numa nova janela)"
          className="inline-flex min-h-10 items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
        >
          Música do desafio
          <ExternalLink aria-hidden="true" className="size-3.5" />
        </a>
      </div>

      <header className="mt-3 flex items-center justify-center gap-3">
        <img
          src="/brand/logotipo-oficial.jpeg"
          alt="E-VALORA"
          width={1254}
          height={1254}
          className="size-14 shrink-0 rounded-xl object-contain"
        />
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
            Evalora Zero
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Descobre. Compara. <span className="text-gradient-gold">Escolhe.</span>
          </p>
        </div>
      </header>

      <section aria-label="Nota sobre comissões" className="mt-4 rounded-xl border border-primary/25 bg-primary/10 px-3 py-2.5 text-xs leading-relaxed text-foreground">
        <p className="flex items-start gap-2">
          <Sparkles aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary" />
          <span>
            A app é gratuita. Alguns links podem dar-te bónus e gerar uma comissão para a E-VALORA.
          </span>
        </p>
      </section>

      <section aria-label="Categorias de recomendações" className="mt-3 flex flex-wrap justify-center gap-1 sm:gap-2">
        {TABS.filter((tab) => tab.id !== "novidades" && tab.id !== "noticias").map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          if (tab.to) {
            return (
              <Link
                key={tab.id}
                to={tab.to}
                className="inline-flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-full border border-border bg-card px-0.5 text-[10px] font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:flex-none sm:flex-row sm:gap-1.5 sm:px-4 sm:text-xs"
              >
                <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                {tab.label}
              </Link>
            );
          }
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                if (tab.id !== activeTab) {
                  setSearch("");
                  setActiveTab(tab.id);
                }
              }}
              className={`inline-flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-full border border-transparent px-0.5 text-[10px] font-semibold transition-colors sm:flex-none sm:flex-row sm:gap-1.5 sm:px-4 sm:text-xs ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <Icon aria-hidden="true" className="size-3.5 shrink-0" />
              {tab.label}
            </button>
          );
        })}
      </section>

      {activeTab === "novidades" ? (
        <NewsPanel />
      ) : activeTab === "noticias" ? (
        <BlogPanel />
      ) : (
        <>
          <div className="relative mt-2.5">
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label="Pesquisar recomendações na categoria selecionada"
              placeholder="Pesquisar nesta categoria…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="h-11 rounded-xl pl-11"
            />
          </div>

          <section aria-labelledby={isOffers ? undefined : "recommendation-category"} className="mt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
              <div>
                {!isOffers && (
                  <h2 id="recommendation-category" className="mb-0.5 text-base font-bold text-foreground">
                    {activeTabInfo?.label}
                  </h2>
                )}
                <p className="text-xs text-muted-foreground">
                  {activeTabInfo?.description ?? "Explora as oportunidades disponíveis."}
                </p>
                {isOffers && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Começamos pelas opções de poupança e banco; cripto e investimento ficam no
                    fim e envolvem risco — lê sempre as condições antes de abrir conta.
                  </p>
                )}
              </div>
              <p className="text-xs text-muted-foreground" aria-live="polite">
                {countLabel}
              </p>
            </div>
            {count === 0 && (
              <div className="mt-4 rounded-3xl border border-border p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  Não encontrámos recomendações com esse nome nesta categoria.
                </p>
                <Button variant="outline" className="mt-4 rounded-full" onClick={() => setSearch("")}>
                  Limpar pesquisa
                </Button>
              </div>
            )}
            <div className="mt-3 grid gap-2.5 md:grid-cols-2">
              {activeOffers.map((offer) =>
                offer.category === "parcerias" ? (
                  <PartnerCard key={offer.url} offer={offer} />
                ) : offer.category === "vendas" ? (
                  <SaleCard key={offer.url} offer={offer} />
                ) : (
                  <OfferCard key={offer.url} offer={offer} />
                ),
              )}
            </div>
          </section>
        </>
      )}

      <section aria-label="Redes sociais da E-VALORA" className="mt-8 border-t border-border pt-7 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          Segue a E-VALORA
        </p>
        <SocialLinks className="mx-auto mt-4 max-w-56 sm:max-w-none" />
        <p className="mt-4 text-sm text-muted-foreground">
          Contacto:{" "}
          <a
            href="mailto:evalora.project@gmail.com"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            evalora.project@gmail.com
          </a>
        </p>
      </section>

      <section className="mt-8 text-center">
        <Button asChild size="lg" className="rounded-full">
          <Link to="/app">
            <Gift className="mr-2 size-4" />
            Voltar ao desafio
          </Link>
        </Button>
      </section>
    </main>
  );
}
