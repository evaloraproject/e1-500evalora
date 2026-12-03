import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, LogOut, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { fetchMyProfile, syncProgress } from "@/lib/ranking";
import { useChallenge } from "@/lib/challenge";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Entrar — DESAFIO 1 → 500" },
      {
        name: "description",
        content:
          "Cria conta ou entra para guardares o progresso do desafio na nuvem e apareceres no ranking universal.",
      },
      { property: "og:title", content: "Entrar no DESAFIO 1 → 500" },
      {
        property: "og:description",
        content: "Guarda o progresso em qualquer dispositivo e entra no ranking universal.",
      },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const { stats, hydrated } = useChallenge();

  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [busy, setBusy] = useState(false);
  const [profileNick, setProfileNick] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    void fetchMyProfile(user.id).then((p) => {
      setProfileNick(p?.nickname ?? null);
      if (!p) {
        const meta = (user.user_metadata?.["nickname"] as string | undefined) ?? "";
        const fallback = meta || user.email?.split("@")[0] || "jogador";
        setNickname(fallback);
      }
    });
  }, [user]);

  const saveProfile = async () => {
    if (!user) return;
    const nick = nickname.trim();
    if (nick.length < 2) {
      toast.error("Escolhe uma alcunha com pelo menos 2 letras");
      return;
    }
    setBusy(true);
    try {
      await syncProgress({
        userId: user.id,
        nickname: nick,
        accumulated: hydrated ? stats.accumulated : 0,
        doneCount: hydrated ? stats.doneCount : 0,
        progress: hydrated ? stats.progress : 0,
      });
      setProfileNick(nick);
      toast.success("Progresso sincronizado com o ranking");
      void navigate({ to: "/ranking" });
    } catch {
      toast.error("Não foi possível guardar a alcunha");
    } finally {
      setBusy(false);
    }
  };

  const withEmail = async () => {
    const mail = email.trim().toLowerCase();
    if (!mail.includes("@")) {
      toast.error("Escreve um email válido");
      return;
    }
    if (password.length < 6) {
      toast.error("A palavra-passe precisa de pelo menos 6 caracteres");
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: mail,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth`,
            data: { nickname: nickname.trim() || mail.split("@")[0] },
          },
        });
        if (error) throw error;
        if (data.session) toast.success("Conta criada. Já podes definir a alcunha.");
        else toast.success("Conta criada. Confirma o email para entrares.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: mail, password });
        if (error) throw error;
        toast.success("Sessão iniciada");
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (/invalid login credentials/i.test(msg)) toast.error("Email ou palavra-passe incorretos");
      else if (/email not confirmed/i.test(msg))
        toast.error("Confirma primeiro o email que te enviámos");
      else if (/already registered|user already/i.test(msg))
        toast.error("Este email já tem conta. Escolhe “Entrar”.");
      else toast.error(msg || "Erro de autenticação");
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    toast.success("Sessão terminada");
  };


  return (
    <main className="mx-auto min-h-screen w-full max-w-md px-5 pt-6 md:max-w-lg md:px-8 safe-bottom">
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
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Conta e ranking</h1>
        </div>
      </header>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Não precisas de conta para usar o Desafio. Cria uma conta se quiseres participar no ranking.
      </p>

      {loading ? (
        <p className="mt-8 text-sm text-muted-foreground">A carregar…</p>
      ) : user ? (
        <section className="mt-5 space-y-4 rounded-2xl border border-border bg-card/60 p-4 sm:p-5">
          <p className="text-sm text-muted-foreground">
            Sessão: <span className="text-foreground">{user.email ?? "conta"}</span>
          </p>
          <div className="space-y-2">
            <label htmlFor="ranking-profile-nickname" className="text-sm font-medium text-foreground">
              Alcunha no ranking
            </label>
            <Input
              id="ranking-profile-nickname"
              autoComplete="nickname"
              value={nickname || profileNick || ""}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="A tua alcunha"
              className="h-12 rounded-2xl"
            />
          </div>
          <Button className="w-full rounded-full" disabled={busy} onClick={saveProfile}>
            <Trophy className="mr-2 size-4" /> Guardar e sincronizar
          </Button>
          <Button variant="secondary" className="w-full rounded-full" onClick={signOut}>
            <LogOut className="mr-2 size-4" /> Terminar sessão
          </Button>
        </section>
      ) : (
        <section className="mt-5 space-y-4 rounded-2xl border border-border bg-card/60 p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ["signup", "Nova conta"],
                ["login", "Já tenho conta"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={mode === key}
                onClick={() => setMode(key)}
                className={
                  mode === key
                    ? "min-h-11 rounded-xl border border-primary/60 bg-primary/15 px-2 text-sm font-semibold text-primary"
                    : "min-h-11 rounded-xl border border-border bg-secondary/50 px-2 text-sm font-semibold text-muted-foreground"
                }
              >
                {label}
              </button>
            ))}
          </div>

          {mode === "signup" && (
            <div className="space-y-1">
              <label htmlFor="ranking-nickname" className="text-sm font-medium">Alcunha no ranking</label>
              <Input
                id="ranking-nickname"
                autoComplete="nickname"
                aria-describedby="ranking-nickname-hint"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Escolhe a tua alcunha"
                className="h-11 rounded-xl"
              />
              <p id="ranking-nickname-hint" className="text-xs text-muted-foreground">
                Escolhe o nome que queres mostrar no ranking.
              </p>
            </div>
          )}
          <div className="space-y-1">
            <label htmlFor="ranking-email" className="text-sm font-medium">Email</label>
            <Input
              id="ranking-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nome@exemplo.pt"
              className="h-11 rounded-xl"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="ranking-password" className="text-sm font-medium">Palavra-passe</label>
            <Input
              id="ranking-password"
              type="password"
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              aria-describedby={mode === "signup" ? "ranking-password-hint" : undefined}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 rounded-xl"
            />
            {mode === "signup" && (
              <p id="ranking-password-hint" className="text-xs text-muted-foreground">Pelo menos 6 caracteres.</p>
            )}
          </div>
          <Button className="min-h-11 w-full rounded-full" disabled={busy} onClick={withEmail}>
            {mode === "signup" ? "Criar conta" : "Entrar"}
          </Button>
        </section>
      )}

      <div className="mt-6 pb-10 text-center">
        <Link to="/ranking" className="inline-flex min-h-10 items-center text-sm text-primary underline underline-offset-4">
          Ver ranking
        </Link>
      </div>
    </main>
  );
}
