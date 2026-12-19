import { createFileRoute, Link } from "@tanstack/react-router";

import { BookPage } from "@/components/BookPage";
import { useRef, useState } from "react";
import { Play } from "lucide-react";

export const Route = createFileRoute("/boas-vindas")({
  head: () => ({
    meta: [
      { title: "Bem-vindo à E-VALORA" },
      {
        name: "description",
        content:
          "Bem-vindo à E-VALORA: poupa sem stress, marca valores de 1 a 500 e chega aos 125.250 €.",
      },
      { property: "og:title", content: "Bem-vindo à E-VALORA" },
      {
        property: "og:description",
        content: "O teu assistente de poupança para o Desafio 1 → 500.",
      },
    ],
  }),
  component: BoasVindas,
});

function BoasVindas() {
  const presentation = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playFailed, setPlayFailed] = useState(false);

  const playPresentation = () => {
    setPlayFailed(false);
    const video = presentation.current;
    if (video) void video.play().catch(() => setPlayFailed(true));
  };

  return (
    <BookPage next="/app" className="py-4 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200">
      <Link to="/" className="w-fit text-sm text-muted-foreground underline underline-offset-4">
        Voltar à capa
      </Link>

      <header className="mx-auto mt-4 flex w-full max-w-[17.5rem] items-center justify-center gap-3">
        <img
          src="/brand/e-valora-logotipo-oficial.jpeg"
          alt=""
          width={48}
          height={48}
          className="size-12 rounded-xl border border-border object-cover"
        />
        <div>
          <p className="text-sm font-medium text-primary">E-VALORA</p>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight">Desafio 1 → 500</h1>
        </div>
      </header>

      <p className="mx-auto mt-3 max-w-[18rem] text-center text-sm leading-relaxed text-muted-foreground">
        Escolhe um número de 1 a 500 e regista o que poupaste.
      </p>

      <ol className="mx-auto mt-4 grid w-full max-w-[19rem] gap-2 text-left">
        {[
          ["1", "Escolhe um número", "Qualquer número de 1 a 500, pela ordem que quiseres."],
          ["2", "Guarda esse valor", "Num mealheiro, numa conta ou onde preferires — o dinheiro fica contigo."],
          ["3", "Marca na app", "Regista o número e vê o total crescer até aos 125 250 €."],
        ].map(([step, title, text]) => (
          <li
            key={step}
            className="flex items-start gap-3 rounded-2xl border border-border bg-card/60 px-3 py-2.5"
          >
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
            >
              {step}
            </span>
            <span>
              <span className="block text-sm font-semibold text-foreground">{title}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                {text}
              </span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-3 max-w-[19rem] text-center text-xs leading-relaxed text-muted-foreground">
        O ritmo é livre: um número por dia, por semana ou quando conseguires. Não há ordem
        obrigatória nem penalização por saltar dias.
      </p>

      <div className="mx-auto my-auto w-[min(100%,13rem,26svh,max(7.5rem,calc((100svh_-_30rem)*0.5625)))] py-3">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-black">
          <video
            ref={presentation}
            onPlay={() => setStarted(true)}
            controls={started}
            playsInline
            preload="none"
            width={1080}
            height={1920}
            poster="/media/evalora-apresentacao-poster.jpg"
            aria-label="Vídeo de apresentação da E-VALORA"
            className="block aspect-[9/16] h-auto w-full"
          >
            <source src="/media/evalora-apresentacao.webm" type="video/webm" />
            <source src="/media/evalora-apresentacao.mp4" type="video/mp4" />
            <a href="/media/evalora-apresentacao.mp4">Ver a apresentação original</a>
          </video>
          {!started && (
            <button
              type="button"
              onClick={playPresentation}
              aria-label="Reproduzir vídeo de apresentação"
              className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-black/70 text-white shadow-lg transition-colors hover:bg-black/90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary"
            >
              <Play className="ml-0.5 size-6 fill-current" aria-hidden="true" />
            </button>
          )}
        </div>
        {playFailed && (
          <a
            href="/media/evalora-apresentacao.mp4"
            className="mt-2 block text-center text-sm text-primary underline"
          >
            Abrir o vídeo original
          </a>
        )}
      </div>
    </BookPage>
  );
}
