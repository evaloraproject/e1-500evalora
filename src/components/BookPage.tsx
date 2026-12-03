import type { ReactNode } from "react";
import { BookCorner, useBookTurn } from "./BookNavigation";

type Props = {
  next: "/boas-vindas" | "/app";
  className?: string;
  children: ReactNode;
};

export function BookPage({ next, className = "", children }: Props) {
  const { turn, disabled } = useBookTurn();

  return (
    <main className="book-perspective mx-auto flex min-h-svh w-full max-w-[25rem] bg-background px-3 py-3 sm:py-5">
      <article
        data-book-sheet
        className="book-page flex min-h-[calc(100svh-1.5rem)] w-full flex-col overflow-hidden rounded-[1.25rem] border border-border/70 bg-card/25 sm:min-h-[calc(100svh-2.5rem)]"
      >
        <div className={`flex flex-1 flex-col px-4 ${className}`}>{children}</div>
        <footer className="mt-4 px-5 pb-11">
          <button
            type="button"
            onClick={() => turn(next)}
            disabled={disabled}
            className="mx-auto block min-h-11 w-full max-w-[16rem] rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {next === "/app" ? "Começar o desafio" : "CONTINUAR"}
          </button>
        </footer>
        <BookCorner to={next} />
      </article>
    </main>
  );
}
