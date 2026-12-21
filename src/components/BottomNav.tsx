import { Link, useRouterState } from "@tanstack/react-router";
import { Gamepad2, Gift, LineChart, PiggyBank, Rocket, Trophy, UserRound } from "lucide-react";

import { cn } from "@/lib/utils";

const ITEMS = [
  { to: "/app", label: "Desafio", icon: PiggyBank },
  { to: "/recomendacoes", label: "Zero", icon: Gift },
  { to: "/futuro", label: "Futuro", icon: Rocket },
  { to: "/sinais", label: "Phoenix", icon: LineChart },
  { to: "/jogar", label: "Jogo", icon: Gamepad2 },
  { to: "/ranking", label: "Ranking", icon: Trophy },
  { to: "/auth", label: "Conta", icon: UserRound },
] as const;

/**
 * Navegação principal rotulada, fixa em baixo.
 * Escondida nas páginas de entrada do livro (capa e boas-vindas),
 * onde o botão de continuar e o canto da página já guiam o utilizador.
 */
export function BottomNav() {
  const path = useRouterState({
    select: (state) => (state.resolvedLocation ?? state.location).pathname,
  });
  const normalized = path.replace(/\/+$/, "") || "/";
  if (normalized === "/" || normalized === "/boas-vindas") return null;

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 mx-auto w-[min(92vw,24rem)] rounded-full border border-border bg-card/95 shadow-lg shadow-black/50 backdrop-blur"
    >
      <ul className="grid grid-cols-7">
        {ITEMS.map(({ to, label, icon: Icon }) => {
          const active = normalized === to;
          return (
            <li key={to}>
              <Link
                to={to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1.5 text-[11px] font-semibold transition-colors",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon aria-hidden="true" className="size-5" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
