import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Bell, BellRing } from "lucide-react";
import { toast } from "sonner";
import { usePostHog } from "@posthog/react";
import { Button } from "@/components/ui/button";
import AuthGateModal from "@/components/AuthGateModal";
import { useAuth } from "@/context/AuthContext";
import {
  getAlert, enableAlert, disableAlert,
  ALERTS_CHANGED, addPendingAlert,
} from "@/lib/alerts";

// Veredito no meio do texto vai em negrito (docs/specs/content/terminology.md).
const CAPTION = <>E-mail às 7pm quando o dia seguinte estiver <strong>Bom</strong>.</>;

// "Me avisa quando der Bom" na página da praia.
// - Logado: liga/desliga o alerta.
// - Visitante: convida a entrar; o alerta liga sozinho depois do login.
export default function AlertToggle({ beach }) {
  const { user, loading: authLoading, openAuthModal } = useAuth();
  const posthog = usePostHog();
  const location = useLocation();
  const loggedIn = Boolean(user);
  const showVisitorCta = !authLoading && !user;
  const [on, setOn] = useState(null); // null = carregando
  const [busy, setBusy] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (!loggedIn) return;
    let cancelled = false;
    getAlert(user.id, beach)
      .then((a) => { if (!cancelled) setOn(Boolean(a?.enabled)); })
      .catch(() => { if (!cancelled) setOn(false); });
    return () => { cancelled = true; };
  }, [loggedIn, user?.id, beach, reload]);

  useEffect(() => {
    const onChange = () => setReload((r) => r + 1);
    window.addEventListener(ALERTS_CHANGED, onChange);
    return () => window.removeEventListener(ALERTS_CHANGED, onChange);
  }, []);

  if (showVisitorCta) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
        <Button
          variant="outline"
          className="w-full h-12 rounded-[var(--radius-minimal)] gap-2 text-[var(--text-primary)]"
          onClick={() => {
            posthog?.capture("login_intent_shown", { trigger: "alert", beach });
            setGateOpen(true);
          }}
        >
          <Bell size={18} />
          Me avisa quando der Bom
        </Button>
        <span className="text-token-subtitle" style={{ color: "var(--text-secondary)", textAlign: "center" }}>
          {CAPTION}
        </span>
        <AuthGateModal
          open={gateOpen}
          onClose={() => {
            posthog?.capture("login_intent_dismissed", { trigger: "alert", beach });
            setGateOpen(false);
          }}
          onConfirm={() => {
            posthog?.capture("login_intent_clicked", { trigger: "alert", beach });
            setGateOpen(false);
            addPendingAlert(beach);
            localStorage.setItem("authFrom", location.pathname + (location.search || ""));
            openAuthModal("login");
          }}
          title="A gente te avisa quando der Bom"
          description={<>Entra ou cria sua conta grátis e a gente te manda um e-mail às 7pm sempre que o dia seguinte estiver <strong>Bom</strong> em {beach}.</>}
          ctaLabel="Entrar e ligar o alerta"
        />
      </div>
    );
  }

  if (!loggedIn) return null;

  async function handleClick() {
    const next = !on;
    setBusy(true);
    setOn(next);
    try {
      if (next) await enableAlert(user.id, beach);
      else await disableAlert(user.id, beach);
      posthog?.capture(next ? "alert_enabled" : "alert_disabled", { beach, from: "beach" });
      window.dispatchEvent(new Event(ALERTS_CHANGED));
      toast.success(next ? "Fechado. A gente te avisa quando amanhã der Bom." : "Alerta desligado. Ele continua em Alertas, no menu.");
    } catch {
      setOn(!next);
      toast.error("Não deu pra salvar o alerta. Tenta de novo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
      <Button
        variant="outline"
        className="w-full h-12 rounded-[var(--radius-minimal)] gap-2 text-[var(--text-primary)]"
        onClick={handleClick}
        disabled={on === null || busy}
        aria-pressed={Boolean(on)}
      >
        {on ? <BellRing size={18} /> : <Bell size={18} />}
        {on ? "Alerta ligado" : "Me avisa quando der Bom"}
      </Button>
      <span className="text-token-subtitle" style={{ color: "var(--text-secondary)", textAlign: "center" }}>
        {on ? "Toca de novo pra desligar. " : ""}{CAPTION}
      </span>
    </div>
  );
}
