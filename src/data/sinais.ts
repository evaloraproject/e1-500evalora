/**
 * Dados da secção «Evalora Phoenix» (análises e sinais).
 *
 * Para já são dados locais/estáticos, estruturados para mais tarde
 * migrarem para uma tabela Supabase `sinais` com os mesmos campos.
 * Os URLs de referência são os mesmos já usados em
 * `src/routes/recomendacoes.tsx` — não duplicar com valores diferentes.
 */

export type SinalLink = {
  label: string;
  url: string;
};

export type Sinal = {
  id: string;
  titulo: string;
  /** Linhas de detalhe do cartão, por ordem de apresentação. */
  detalhes: string[];
  /** Linha de código(s) do ativo, quando aplicável (ex.: «Código: EXPD»). */
  codigos?: string;
  /** Data da análise no formato apresentado ao utilizador. */
  dataAnalise: string;
};

export type QuadroSinais = {
  id: string;
  titulo: string;
  sinais: Sinal[];
  /** Botões de ligação apresentados por baixo do quadro. */
  links: SinalLink[];
};

const XTB_URL =
  "https://app.xtb.com/Q4np/raf?af_no_preview=1&pid=raf&deep_link_value=https%3A%2F%2Fxstation5.xtb.com%2F%23%2Fdeeplink%2FrafReceive%3Fc%3Draf%26code%3DUoCUJA6RXTJhpjMdIgMp8RyQP2s8ufF1";
const BYBIT_URL = "https://partner.bybit.eu/b/aff_59342_162579";
const REVOLUT_URL =
  "https://revolut.com/referral/?referral-code=andr90qci!AUG1-26-AR&geo-redirect";

export const QUADROS_SINAIS: QuadroSinais[] = [
  {
    id: "acoes-etfs",
    titulo: "Ações e ETFs",
    sinais: [
      {
        id: "expd-2026-12-19",
        titulo: "Ação — EXPD",
        detalhes: ["Expeditors Intl (USD) · NYSE"],
        codigos: "Código: EXPD",
        dataAnalise: "19/12/2026",
      },
      {
        id: "etfs-acumulacao-2026-12-11",
        titulo: "ETFs — Oportunidades de acumulação",
        detalhes: [
          "VUAA (S&P 500) e VWRA (FTSE All-World) abaixo da média móvel de 50 semanas — zona historicamente interessante para acumulação de longo prazo.",
          "Possível correção até: 129,75$ (VUAA) · 167,77$ (VWRA)",
        ],
        codigos: "Códigos: VUAA · VWRA",
        dataAnalise: "11/12/2026",
      },
    ],
    links: [{ label: "Link · XTB", url: XTB_URL }],
  },
  {
    id: "criptomoedas",
    titulo: "Criptomoedas",
    sinais: [
      {
        id: "btc-acumulacao-2026-12-19",
        titulo: "Bitcoin — Plano de acumulação",
        detalhes: [
          "1.ª entrada 25% · 59.500$–58.500$",
          "2.ª entrada 12,5% · 76.000$",
          "3.ª entrada 12,5% · 70.000$",
          "4.ª entrada 25% · 55.500$–54.500$",
          "5.ª entrada 25% · 50.500$–49.500$",
          "Total: 100% da alocação planeada para Bitcoin",
        ],
        dataAnalise: "19/12/2026",
      },
    ],
    links: [
      { label: "Link · Bybit", url: BYBIT_URL },
      { label: "Link · Revolut", url: REVOLUT_URL },
    ],
  },
];

export const AVISO_LEGAL_SINAIS =
  "Conteúdo meramente informativo e educativo, com base em análises de fontes externas. Não constitui aconselhamento financeiro, nem recomendação de compra ou venda de qualquer ativo. Investir envolve risco, incluindo a perda do capital. Faz sempre a tua própria análise antes de decidir.";
