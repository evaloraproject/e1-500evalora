import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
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
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeHeight, setIframeHeight] = useState<number | null>(null);

  // O jogo vive na mesma origem (/jogo/), por isso dá para medir a altura
  // real do conteúdo e ajustar o iframe a ela: fica um só scroll, o da
  // página, em vez de scroll dentro de scroll.
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    let observer: ResizeObserver | null = null;

    const observeContent = () => {
      observer?.disconnect();
      observer = null;
      const doc = iframe.contentDocument;
      if (!doc?.body) return;
      const measure = () => {
        const height = Math.max(
          doc.documentElement.scrollHeight,
          doc.body?.scrollHeight ?? 0,
        );
        if (height > 0) {
          setIframeHeight((previous) => (previous === height ? previous : height));
        }
      };
      observer = new ResizeObserver(measure);
      observer.observe(doc.documentElement);
      observer.observe(doc.body);
      measure();
    };

    iframe.addEventListener("load", observeContent);
    observeContent();
    return () => {
      iframe.removeEventListener("load", observeContent);
      observer?.disconnect();
    };
  }, []);

  return (
    <main className="mx-auto min-h-screen w-full max-w-md px-2 pt-3 sm:px-5 sm:pt-6 md:max-w-2xl md:px-8 safe-bottom">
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

      <div className="mt-2 sm:mt-4">
        <iframe
          ref={iframeRef}
          src="/jogo/"
          title="Mini Boss — O Jogo"
          loading="eager"
          scrolling="no"
          style={{ height: iframeHeight ? `${iframeHeight}px` : "70dvh" }}
          className="block w-full overflow-hidden rounded-2xl border border-border bg-black"
        />
      </div>
    </main>
  );
}
