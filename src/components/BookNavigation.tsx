import type { ReactNode } from "react";

/**
 * Moldura de navegação da app.
 *
 * A antiga animação de «virar a página» foi removida: atrasava cada toque
 * (840 ms antes de navegar) e desativava os botões durante a transição,
 * o que fazia a app parecer avariada. A navegação é agora imediata.
 * Os botões flutuantes que duplicavam a navegação inferior (canto da
 * página e atalho de recomendações) também foram removidos.
 */
export const RECOMMENDATIONS_RESET_EVENT = "evalora:recommendations-reset";

export function BookNavigation({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
