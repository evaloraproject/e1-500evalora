import { createFileRoute } from "@tanstack/react-router";
import { Gamepad2 } from "lucide-react";

export const Route = createFileRoute("/jogar")({
  head: () => ({
    meta: [
      { title: "Mini Boss — O Jogo — E-VALORA" },
      {
        name: "description",
        content:
          "Joga com o Mini Boss dentro da app E-VALORA: apanha euros, derrota o Sr. Gasto e chega aos 500 €.",
      },
      { property: "og:title", content: "Mini Boss — O Jogo — E-VALORA" },
      {
        property: "og:description",
        content: "Apanha euros, derrota o Sr. Gasto e chega aos 500 €.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: JogarPage,
});

function JogarPage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-2 pt-3 pb-[calc(env(safe-area-inset-bottom)+5.25rem)] sm:px-5 sm:pt-6 md:max-w-2xl md:px-8">
      <header className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary sm:size-12"
        >
          <Gamepad2 className="size-6" />
        </span>
        <div>
          <p className="text-xs font-medium text-primary">E-VALORA</p>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Mini Boss — O Jogo
          </h1>
        </div>
      </header>

      <p className="mt-2 hidden text-sm leading-relaxed text-muted-foreground sm:block">
        Apanha euros, derrota o Sr. Gasto e chega aos 500 €.
      </p>

      <div className="relative mt-2 min-h-0 flex-1 sm:mt-4">
        <iframe
          src="/jogo/"
          title="Mini Boss — O Jogo"
          loading="eager"
          className="absolute inset-0 block h-full w-full rounded-2xl border border-border bg-black"
        />
      </div>
    </main>
  );
}
