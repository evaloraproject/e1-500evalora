import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, LineChart } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AVISO_LEGAL_SINAIS,
  QUADROS_SINAIS,
  type QuadroSinais,
  type Sinal,
} from "@/data/sinais";

export const Route = createFileRoute("/sinais")({
  head: () => ({
    meta: [
      { title: "Análises e sinais — DESAFIO 1 → 500" },
      {
        name: "description",
        content:
          "Análises de ações, ETFs e criptomoedas organizadas pela E-VALORA. Conteúdo informativo e educativo; não é aconselhamento financeiro.",
      },
      { property: "og:title", content: "Análises e sinais — E-VALORA" },
      {
        property: "og:description",
        content:
          "Ações, ETFs e criptomoedas: análises e planos de acumulação, com aviso de risco.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SinaisPage,
});

function SinalCard({ sinal }: { sinal: Sinal }) {
  return (
    <article className="rounded-2xl border border-border bg-card p-3.5 sm:p-4">
      <h3 className="text-sm font-semibold text-foreground">{sinal.titulo}</h3>
      {sinal.detalhes.map((linha) => (
        <p key={linha} className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
          {linha}
        </p>
      ))}
      {sinal.codigos && (
        <p className="mt-2 text-xs text-muted-foreground">
          {sinal.codigos.split(":")[0]}:{" "}
          <span className="font-semibold text-foreground">
            {sinal.codigos.split(":").slice(1).join(":").trim()}
          </span>
        </p>
      )}
      <p className="mt-2 text-[11px] text-muted-foreground/80">
        Análise de {sinal.dataAnalise}
      </p>
    </article>
  );
}

function Quadro({ quadro }: { quadro: QuadroSinais }) {
  return (
    <section aria-labelledby={`quadro-${quadro.id}`} className="mt-6 first:mt-5">
      <h2
        id={`quadro-${quadro.id}`}
        className="text-xs font-bold uppercase tracking-[0.15em] text-primary"
      >
        {quadro.titulo}
      </h2>
      <div className="mt-2.5 grid gap-2.5">
        {quadro.sinais.map((sinal) => (
          <SinalCard key={sinal.id} sinal={sinal} />
        ))}
      </div>
      {quadro.links.length > 0 && (
        <div className="mt-3 flex gap-2">
          {quadro.links.map((link) => (
            <Button
              key={link.label}
              asChild
              variant="outline"
              className="min-h-10 flex-1 rounded-full"
            >
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            </Button>
          ))}
        </div>
      )}
    </section>
  );
}

function SinaisPage() {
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
          <LineChart className="size-6" />
        </span>
        <div>
          <p className="text-xs font-medium text-primary">E-VALORA</p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Análises e sinais
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">Área privada</p>
        </div>
      </header>

      {QUADROS_SINAIS.map((quadro) => (
        <Quadro key={quadro.id} quadro={quadro} />
      ))}

      <footer className="mt-8 border-t border-border pt-4">
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          {AVISO_LEGAL_SINAIS}
        </p>
      </footer>
    </main>
  );
}
