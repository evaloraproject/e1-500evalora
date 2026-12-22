import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, PiggyBank, RefreshCw, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { fetchRanking } from "@/lib/ranking";
import { formatEur } from "@/lib/challenge";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ranking")({
  head: () => ({
    meta: [
      { title: "Ranking universal — DESAFIO 1 → 500" },
      {
        name: "description",
        content:
          "Vê o ranking de quem está a poupar no desafio 1 → 500: alcunha, total acumulado, números concluídos e progresso.",
      },
      { property: "og:title", content: "Ranking do DESAFIO 1 → 500" },
      {
        property: "og:description",
        content: "Compara o teu progresso com os outros participantes do desafio de poupança.",
      },
    ],
  }),
  component: RankingPage,
});

function RankingUnavailable({
  title,
  message,
  onRetry,
  retrying,
}: {
  title: string;
  message: string;
  onRetry: () => void;
  retrying: boolean;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card/60 p-5 text-center">
      <span
        aria-hidden="true"
        className="mx-auto grid size-12 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary"
      >
        <Trophy className="size-6" />
      </span>
      <h2 className="mt-3 text-base font-semibold text-foreground">{title}</h2>
      <p className="mx-auto mt-2 max-w-[42ch] text-sm leading-relaxed text-muted-foreground">
        {message}
      </p>
      <p className="mx-auto mt-2 max-w-[42ch] text-sm leading-relaxed text-muted-foreground">
        O ranking vai mostrar a alcunha, o total poupado e o progresso de quem
        participa no Desafio 1 → 500. Enquanto isso, o teu desafio continua a
        contar normalmente.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <Button
          type="button"
          variant="outline"
          className="min-h-11 rounded-full"
          onClick={onRetry}
          disabled={retrying}
        >
          <RefreshCw aria-hidden="true" className={cn("size-4", retrying && "animate-spin")} />
          {retrying ? "A tentar…" : "Tentar novamente"}
        </Button>
        <Button asChild className="min-h-11 rounded-full">
          <Link to="/app">
            <PiggyBank aria-hidden="true" className="size-4" />
            Ir para o Desafio
          </Link>
        </Button>
      </div>
    </div>
  );
}

function RankingPage() {
  const { user } = useAuth();
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["ranking"],
    queryFn: ({ signal }) => fetchRanking(signal),
    // Sem repetições automáticas: ao fim do limite de 10 segundos mostramos
    // o estado amigável e é a pessoa que decide tentar outra vez.
    retry: false,
  });

  return (
    <main className="mx-auto min-h-screen w-full max-w-md px-5 pt-6 md:max-w-2xl md:px-8 safe-bottom">
      <Link
        to="/app"
        className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft aria-hidden="true" className="size-4" /> Voltar ao desafio
      </Link>

      <header className="mt-4 flex items-center gap-3">
        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
          <Trophy className="size-6" />
        </span>
        <div>
          <p className="text-xs font-medium text-primary">Desafio 1 → 500</p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Ranking do desafio</h1>
          <p className="mt-1 text-xs text-muted-foreground">Top 100 por total poupado</p>
        </div>
      </header>

      {!user && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/60 px-3 py-2.5">
          <p className="max-w-[30ch] text-xs leading-relaxed text-muted-foreground">
            O ranking mostra a alcunha e o progresso, incluindo quanto foi poupado.
          </p>
          <Button asChild size="sm" className="min-h-10 rounded-full">
            <Link to="/auth">Entrar no ranking</Link>
          </Button>
        </div>
      )}

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        Aqui vês quem está a poupar no Desafio 1 → 500, ordenado pelo total
        acumulado. Só aparece a alcunha e o progresso — nada de dados pessoais.
      </p>

      <section aria-label="Participantes do ranking" aria-busy={isLoading} className="mt-5 pb-10">
        {isLoading && <p role="status" className="text-sm text-muted-foreground">A carregar o ranking…</p>}
        {error && (
          <div role="alert">
            <RankingUnavailable
              title="O ranking está a ser preparado"
              message="Ainda não conseguimos mostrar a classificação. Pode ser só um momento — tenta outra vez daqui a pouco."
              onRetry={() => void refetch()}
              retrying={isFetching}
            />
          </div>
        )}
        {!error && data?.length === 0 && (
          <RankingUnavailable
            title="Ainda não há participantes"
            message="O ranking está a ser preparado e ainda não tem ninguém para mostrar. Sê dos primeiros a entrar."
            onRetry={() => void refetch()}
            retrying={isFetching}
          />
        )}
        {data && data.length > 0 && (
          <div className="overflow-hidden rounded-2xl border border-border bg-card/60">
            <div aria-hidden="true" className="flex items-center justify-between gap-2 border-b border-border px-3 py-2.5 text-xs font-medium text-muted-foreground">
              <span>Participante</span>
              <span>Total poupado</span>
            </div>
            <ol aria-label="Classificação por total poupado" role="list" className="divide-y divide-border">
              {data.map((row, i) => (
                <li
                  key={row.id}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-3",
                    row.id === user?.id && "bg-primary/10",
                  )}
                >
                  <span
                    aria-label={`Posição ${i + 1}`}
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-lg border text-sm font-bold tabular-nums",
                      i < 3
                        ? "border-primary/25 bg-primary/10 text-primary"
                        : "border-border bg-secondary/60 text-muted-foreground",
                    )}
                  >{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">{row.nickname}</p>
                    <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
                      {row.done_count} / 500 · {Number(row.progress).toLocaleString("pt-PT", { maximumFractionDigits: 1 })}%
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-bold tabular-nums text-foreground">
                    {formatEur(Number(row.accumulated))}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>
    </main>
  );
}
