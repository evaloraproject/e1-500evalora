import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bell, BellRing, Download, ShieldCheck, Smartphone } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

// Chaves próprias desta funcionalidade — não mexem no progresso do desafio.
const REMINDER_KEY = "evalora:lembrete-diario";
const DISMISSED_KEY = "evalora:retencao-dispensado";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function isIos() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/**
 * Convite a instalar a app + lembrete diário local.
 * Só aparece depois da primeira marcação e pode ser dispensado.
 * O lembrete usa a Notification API local: sem servidor de push,
 * a notificação surge quando a app está aberta ou ao voltar a abri-la
 * depois da hora escolhida. Não prometemos mais do que isso.
 */
export function RetentionCard() {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(true);
  const [reminderTime, setReminderTime] = useState<string | null>(null);
  const [permission, setPermission] = useState<NotificationPermission | "unsupported">(
    "unsupported",
  );

  useEffect(() => {
    setDismissed(window.localStorage.getItem(DISMISSED_KEY) === "1");
    setInstalled(isStandalone());
    setReminderTime(window.localStorage.getItem(REMINDER_KEY));
    if ("Notification" in window) setPermission(Notification.permission);

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallEvent(null);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  // Lembrete local: se já passou a hora de hoje e ainda não foi mostrado, avisa ao abrir.
  useEffect(() => {
    if (!reminderTime || permission !== "granted") return;
    const [hours = 9, minutes = 0] = reminderTime.split(":").map(Number);
    const now = new Date();
    const due = new Date(now);
    due.setHours(hours, minutes, 0, 0);
    const shownKey = `evalora:lembrete-mostrado:${now.toISOString().slice(0, 10)}`;
    const notify = () => {
      if (window.localStorage.getItem(shownKey)) return;
      window.localStorage.setItem(shownKey, "1");
      try {
        new Notification("E-VALORA — Desafio 1 → 500", {
          body: "Quanto poupaste hoje? Escolhe um número e marca-o na grelha.",
          icon: "/apple-touch-icon.png",
        });
      } catch {
        // Alguns navegadores exigem service worker; sem ele, o lembrete fica só na app.
      }
    };
    if (now >= due) {
      notify();
      return;
    }
    const timer = window.setTimeout(notify, due.getTime() - now.getTime());
    return () => window.clearTimeout(timer);
  }, [reminderTime, permission]);

  if (dismissed) return null;

  const dismiss = () => {
    window.localStorage.setItem(DISMISSED_KEY, "1");
    setDismissed(true);
  };

  const install = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setInstallEvent(null);
  };

  const enableReminder = async (time: string) => {
    if (!("Notification" in window)) {
      toast.error("Este navegador não suporta notificações.");
      return;
    }
    const result =
      Notification.permission === "granted"
        ? "granted"
        : await Notification.requestPermission();
    setPermission(result);
    if (result !== "granted") {
      toast.error("Sem permissão de notificações, o lembrete não pode avisar-te.");
      return;
    }
    window.localStorage.setItem(REMINDER_KEY, time);
    setReminderTime(time);
    toast.success(`Lembrete diário às ${time}`, {
      description: "Avisa-te neste dispositivo quando abrires a app a partir dessa hora.",
    });
  };

  const disableReminder = () => {
    window.localStorage.removeItem(REMINDER_KEY);
    setReminderTime(null);
    toast.success("Lembrete diário desligado");
  };

  return (
    <section
      aria-label="Instalar a app e lembrete diário"
      className="mt-4 rounded-2xl border border-primary/30 bg-primary/5 p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-sm font-bold text-foreground">Volta amanhã, sem esforço</h2>
        <button
          type="button"
          onClick={dismiss}
          className="shrink-0 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Agora não
        </button>
      </div>

      <div className="mt-3 grid gap-3">
        {installed ? (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Smartphone aria-hidden="true" className="size-4 shrink-0 text-primary" />
            A app já está instalada neste dispositivo. 🎉
          </p>
        ) : installEvent ? (
          <Button type="button" className="w-full rounded-xl" onClick={() => void install()}>
            <Download aria-hidden="true" className="size-4" />
            Instalar a app no telemóvel
          </Button>
        ) : isIos() ? (
          <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
            <Smartphone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              Para instalar no iPhone: toca em <strong className="text-foreground">Partilhar</strong>{" "}
              no Safari e escolhe{" "}
              <strong className="text-foreground">Adicionar ao ecrã principal</strong>.
            </span>
          </p>
        ) : (
          <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
            <Smartphone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              Instala a app a partir do menu do navegador (
              <strong className="text-foreground">Instalar app</strong> ou{" "}
              <strong className="text-foreground">Adicionar ao ecrã principal</strong>) para
              abrires o desafio num toque.
            </span>
          </p>
        )}

        {reminderTime ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <BellRing aria-hidden="true" className="size-4 shrink-0 text-primary" />
              Lembrete diário às <strong className="text-foreground">{reminderTime}</strong>
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="rounded-full"
              onClick={disableReminder}
            >
              Desligar
            </Button>
          </div>
        ) : (
          <div>
            <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
              <Bell aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>Queres um lembrete diário para marcares o número do dia?</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {["09:00", "19:00", "21:00"].map((time) => (
                <Button
                  key={time}
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => void enableReminder(time)}
                >
                  Às {time}
                </Button>
              ))}
            </div>
            {permission === "denied" && (
              <p className="mt-2 text-xs text-muted-foreground">
                As notificações estão bloqueadas nas definições do navegador para este site.
              </p>
            )}
          </div>
        )}

        <p className="flex items-start gap-2 border-t border-border/60 pt-3 text-xs leading-relaxed text-muted-foreground">
          <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>
            O teu progresso fica guardado <strong className="text-foreground">neste dispositivo</strong>.
            Para não o perderes se mudares de telemóvel, usa{" "}
            <strong className="text-foreground">Exportar</strong> aqui em baixo ou{" "}
            <Link to="/auth" className="font-semibold text-primary underline underline-offset-4">
              cria uma conta gratuita
            </Link>{" "}
            para guardares o progresso na nuvem.
          </span>
        </p>
      </div>
    </section>
  );
}
