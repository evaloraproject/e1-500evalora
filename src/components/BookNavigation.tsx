import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Gift } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";

const cornerTargets = {
  "/": "/boas-vindas",
  "/boas-vindas": "/app",
  "/app": "/recomendacoes",
  "/recomendacoes": "/app",
  "/ranking": "/auth",
  "/auth": "/ranking",
} as const;

export type BookRoute = keyof typeof cornerTargets;
export const RECOMMENDATIONS_RESET_EVENT = "evalora:recommendations-reset";
const TURN_MS = 840;
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isBookRoute = (path: string): path is BookRoute => Object.hasOwn(cornerTargets, path);
const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

const TurnContext = createContext<{
  turn: (to: BookRoute) => void;
  disabled: boolean;
}>({ turn: () => undefined, disabled: true });

export const useBookTurn = () => useContext(TurnContext);

export function BookCorner({ to, pinned = false }: { to: BookRoute; pinned?: boolean }) {
  const { turn, disabled } = useBookTurn();

  return (
    <button
      type="button"
      onClick={() => turn(to)}
      disabled={disabled}
      className={pinned ? "book-page-corner book-page-corner-pinned" : "book-page-corner"}
      aria-label="Virar a página"
      title="Virar a página"
    />
  );
}

export function BookNavigation({ children }: { children: ReactNode }) {
  const path = normalize(useRouterState({ select: (state) => (state.resolvedLocation ?? state.location).pathname }));
  const requestedPath = normalize(useRouterState({ select: (state) => state.location.pathname }));
  const navigate = useNavigate();
  const sheet = useRef<HTMLDivElement>(null);
  const lastPath = useRef(path);
  const pending = useRef<{ to: BookRoute; timer: ReturnType<typeof setTimeout> } | null>(null);
  const [ready, setReady] = useState(false);
  const [outgoingPath, setOutgoingPath] = useState<string>();
  const [incomingPath, setIncomingPath] = useState<string>();

  useEffect(() => {
    setReady(true);
    return () => {
      if (pending.current) clearTimeout(pending.current.timer);
      pending.current = null;
    };
  }, []);

  const setHinge = () => {
    const element = sheet.current;
    if (element) {
      element.style.setProperty("--book-hinge", `${window.innerHeight / 2 - element.getBoundingClientRect().top}px`);
    }
  };

  useEffect(() => {
    const prev = lastPath.current;
    if (prev === path) return;
    lastPath.current = path;
    const animated = pending.current?.to === path;
    if (pending.current) clearTimeout(pending.current.timer);
    pending.current = null;
    setOutgoingPath(undefined);
    // Browser Back/Forward and successful account navigation already changed the URL.
    if (!animated && isBookRoute(prev) && isBookRoute(path) && !prefersReducedMotion()) {
      setHinge();
      setIncomingPath(path);
    } else {
      setIncomingPath(undefined);
    }
  }, [path]);

  const turn = (to: BookRoute) => {
    if (to === path || pending.current) return;
    if (prefersReducedMotion()) {
      void navigate({ to });
      return;
    }

    setHinge();
    setIncomingPath(undefined);
    setOutgoingPath(path);
    const timer = setTimeout(() => {
      void navigate({ to }).finally(() => {
        if (pending.current?.timer === timer && normalize(window.location.pathname) !== to) {
          pending.current = null;
          setOutgoingPath(undefined);
        }
      });
    }, TURN_MS);
    pending.current = { to, timer };
  };

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (
      !isBookRoute(path) || prefersReducedMotion() || event.defaultPrevented ||
      event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    ) return;

    const anchor = (event.target as Element).closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement) || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;
    const url = new URL(anchor.href);
    const to = normalize(url.pathname);
    if (url.origin !== window.location.origin || url.search || url.hash || to === path || !isBookRoute(to)) return;

    event.preventDefault();
    turn(to);
  };

  const turning = outgoingPath === path && requestedPath === path;
  const pinned = isBookRoute(path) && path !== "/" && path !== "/boas-vindas";
  return (
    <TurnContext.Provider value={{ turn, disabled: !ready || outgoingPath === path }}>
      <div
        data-book-route={path}
        style={{ "--book-turn-duration": `${TURN_MS}ms` } as CSSProperties}
        className={turning ? "book-navigation-running" : incomingPath === path ? "book-navigation-entering" : undefined}
        onClickCapture={handleClick}
      >
        <div
          ref={sheet}
          className="book-navigation-sheet"
          onAnimationEnd={(event) => {
            if (event.animationName === "book-unturn") setIncomingPath(undefined);
          }}
        >
          {children}
        </div>
        {isBookRoute(path) && (
          <button
            type="button"
            className="book-recommendations-shortcut"
            aria-label="Recomendações"
            title="Recomendações"
            disabled={!ready || outgoingPath === path}
            onClick={() => {
              if (path === "/recomendacoes") {
                window.dispatchEvent(new Event(RECOMMENDATIONS_RESET_EVENT));
                window.scrollTo({ top: 0, behavior: "instant" });
              } else {
                turn("/recomendacoes");
              }
            }}
          >
            <Gift aria-hidden="true" size={22} />
          </button>
        )}
        {pinned && <BookCorner to={cornerTargets[path]} pinned />}
      </div>
    </TurnContext.Provider>
  );
}
