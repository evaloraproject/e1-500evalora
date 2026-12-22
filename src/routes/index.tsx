import { createFileRoute } from "@tanstack/react-router";

import { BookPage } from "@/components/BookPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "E-VALORA — Desafio 1 → 500" },
      {
        name: "description",
        content:
          "E-VALORA: o desafio de poupança de 1 a 500. Acumula até 125 250 € e acompanha o teu progresso.",
      },
      { property: "og:title", content: "E-VALORA — Desafio 1 → 500" },
      {
        property: "og:description",
        content: "Poupa de 1 € a 500 €, um número de cada vez, até aos 125 250 €.",
      },
    ],
  }),
  component: Splash,
});

// Mini-exemplo da grelha: alguns números já marcados a dourado.
const EXAMPLE_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const EXAMPLE_DONE = new Set([1, 2, 5, 9]);

function Splash() {
  return (
    <BookPage next="/boas-vindas" className="items-center justify-center py-4">
      <h1 className="sr-only">E-VALORA — Desafio 1 → 500</h1>
      <img
        src="/primeira-pagina.jpeg"
        alt="E-VALORA — Desafio 1 → 500"
        width={1092}
        height={1440}
        className="block h-auto w-[min(100%,19rem,calc(52svh_-_2rem))] rounded-2xl"
      />
      <p className="mt-4 max-w-[19rem] text-center text-base font-semibold leading-snug text-foreground">
        Poupa de <span className="text-primary">1 € a 500 €</span>, um número de cada vez —
        até <span className="text-primary">125 250 €</span>.
      </p>
      <p className="mt-1.5 max-w-[19rem] text-center text-sm leading-relaxed text-muted-foreground">
        Escolhe um número, guarda esse valor e marca-o na grelha. Sem conta, ao teu ritmo.
      </p>
      <div
        aria-hidden="true"
        className="mt-4 grid grid-cols-6 gap-1.5"
      >
        {EXAMPLE_NUMBERS.map((n) => (
          <span
            key={n}
            className={
              EXAMPLE_DONE.has(n)
                ? "grid size-9 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground"
                : "grid size-9 place-items-center rounded-lg border border-border bg-secondary/50 text-sm font-medium text-muted-foreground"
            }
          >
            {n}
          </span>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Exemplo: 1 + 2 + 5 + 9 = <span className="font-semibold text-primary">17 € poupados</span>
      </p>
    </BookPage>
  );
}
