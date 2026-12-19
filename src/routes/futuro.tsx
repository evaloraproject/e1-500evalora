import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Rocket } from "lucide-react";

import { AVISO_LEGAL_SINAIS } from "@/data/sinais";

export const Route = createFileRoute("/futuro")({
  head: () => ({
    meta: [
      { title: "Evalora Futuro — DESAFIO 1 → 500" },
      {
        name: "description",
        content:
          "Evalora Futuro: o trade ao vivo da E-VALORA está em testes. Novidades em breve. Conteúdo informativo; não é aconselhamento financeiro.",
      },
      { property: "og:title", content: "Evalora Futuro — E-VALORA" },
      {
        property: "og:description",
        content: "Novidades em breve — o Evalora Futuro live está a chegar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FuturoPage,
});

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
        </div>
      </header>

      <section className="mt-6 rounded-2xl border border-border bg-card p-4 sm:p-5">
        <h2 className="text-base font-semibold text-foreground">
          Novidades em breve
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          O Evalora Futuro <strong className="font-semibold text-primary">live</strong> — o
          trade ao vivo — está a chegar. Estamos a testá-lo em simulação, com calma e sem
          atalhos, antes de o abrirmos a todos.
        </p>
      </section>

      <footer className="mt-8 border-t border-border pt-4">
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          {AVISO_LEGAL_SINAIS}
        </p>
      </footer>
    </main>
  );
}
