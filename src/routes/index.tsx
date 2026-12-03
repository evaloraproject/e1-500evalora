import { createFileRoute } from "@tanstack/react-router";

import { BookPage } from "@/components/BookPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "E-VALORA — Desafio 1 → 500" },
      {
        name: "description",
        content:
          "E-VALORA: o desafio de poupança de 1 a 500. Acumula até 125.250 € e acompanha o teu progresso.",
      },
      { property: "og:title", content: "E-VALORA — Desafio 1 → 500" },
      {
        property: "og:description",
        content: "Poupa de 1 € a 500 €, um número de cada vez, até aos 125.250 €.",
      },
    ],
  }),
  component: Splash,
});

function Splash() {
  return (
    <BookPage next="/boas-vindas" className="items-center justify-center py-4">
      <h1 className="sr-only">E-VALORA — Desafio 1 → 500</h1>
      <img
        src="/primeira-pagina.jpeg"
        alt="E-VALORA — Desafio 1 → 500"
        width={1092}
        height={1440}
        className="block h-auto w-[min(100%,21.5rem,calc(67svh_-_2rem))] rounded-2xl"
      />
    </BookPage>
  );
}
