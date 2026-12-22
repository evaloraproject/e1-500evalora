import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bot,
  FlaskConical,
  Gift,
  ListChecks,
  PiggyBank,
  Rocket,
  ShieldAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { AVISO_LEGAL_SINAIS } from "@/data/sinais";

export const Route = createFileRoute("/futuro")({
  head: () => ({
    meta: [
      { title: "Evalora Futuro — DESAFIO 1 → 500" },
      {
        name: "description",
        content:
          "Evalora Futuro: o robô da E-VALORA está em fase de testes em simulação, sem dinheiro real. Conteúdo informativo; não é aconselhamento financeiro.",
      },
      { property: "og:title", content: "Evalora Futuro — E-VALORA" },
      {
        property: "og:description",
        content:
          "O robô da E-VALORA está a ser testado em simulação, com calma e sem atalhos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FuturoPage,
});

const SECCOES = [
  {
    icon: Bot,
    titulo: "O que é o Evalora Futuro",
    texto:
      "É o projeto de um robô da E-VALORA: um programa com regras fixas e definidas à partida para estudar os mercados e, no futuro, executar operações de forma automática, sem decisões por impulso. Não é uma pessoa a adivinhar o mercado — são regras testadas antes de qualquer passo seguinte.",
  },
  {
    icon: FlaskConical,
    titulo: "Fase atual: testes em simulação",
    texto:
      "Neste momento o robô está apenas em testes em simulação, sem dinheiro real. Isso quer dizer que nenhuma operação verdadeira está a ser feita em nome de ninguém: estamos a observar como as regras se comportam, com calma e sem atalhos, antes de pensar em abrir seja o que for.",
  },
  {
    icon: ListChecks,
    titulo: "O que estamos a validar",
    texto:
      "Se as regras aguentam períodos diferentes do mercado, incluindo fases difíceis; se os custos das operações não comem o resultado; quanto pode cair antes de recuperar; e se o comportamento em simulação é consistente ao longo do tempo, e não apenas sorte de algumas semanas. Se não passar nestes testes, não avança.",
  },
  {
    icon: Rocket,
    titulo: "Próximos passos",
    texto:
      "Continuar a simulação e a rever os resultados com regularidade. Só depois de uma validação consistente é que faz sentido falar de qualquer passo seguinte — e, mesmo aí, sem promessas: nos mercados ninguém pode garantir ganhos, e o risco de perda existe sempre. Quando houver novidades reais, aparecem aqui.",
  },
];

function FuturoPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-md px-5 py-6 md:max-w-2xl md:px-8 safe-bottom">
      <Link
        to="/app"
        className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft aria-hidden="true" className="size-4" /> Voltar ao desafio
      </Link>

      <header className="mt-4 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary"
        >
          <Rocket className="size-6" />
        </span>
        <div>
          <p className="text-xs font-medium text-primary">E-VALORA</p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Evalora Futuro
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            O robô da E-VALORA, em testes em simulação
          </p>
        </div>
      </header>

      <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
        <FlaskConical aria-hidden="true" className="size-3.5" />
        Em simulação — sem dinheiro real
      </p>

      <div className="mt-5 space-y-3">
        {SECCOES.map(({ icon: Icon, titulo, texto }) => (
          <section
            key={titulo}
            className="rounded-2xl border border-border bg-card p-4 sm:p-5"
          >
            <h2 className="flex items-center gap-2.5 text-base font-semibold text-foreground">
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-lg border border-primary/25 bg-primary/10 text-primary"
              >
                <Icon className="size-4" />
              </span>
              {titulo}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {texto}
            </p>
          </section>
        ))}
      </div>

      <section
        aria-label="Enquanto o Futuro é testado"
        className="mt-5 rounded-2xl border border-primary/25 bg-primary/10 p-4 sm:p-5"
      >
        <h2 className="text-base font-semibold text-foreground">
          Enquanto isso, o que já podes usar
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          O Desafio 1 → 500 e as recomendações do Evalora Zero já estão
          disponíveis. São a base da E-VALORA: poupar com calma, um número de
          cada vez.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button asChild className="min-h-11 rounded-full">
            <Link to="/app">
              <PiggyBank aria-hidden="true" className="size-4" />
              Ir para o Desafio
            </Link>
          </Button>
          <Button asChild variant="outline" className="min-h-11 rounded-full">
            <Link to="/recomendacoes">
              <Gift aria-hidden="true" className="size-4" />
              Ver o Evalora Zero
            </Link>
          </Button>
        </div>
      </section>

      <footer className="mt-8 border-t border-border pt-4">
        <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground">
          <ShieldAlert aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
          <span>
            {AVISO_LEGAL_SINAIS} Resultados em simulação não garantem
            resultados futuros.
          </span>
        </p>
      </footer>
    </main>
  );
}
