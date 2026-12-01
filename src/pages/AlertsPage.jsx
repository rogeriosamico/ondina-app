import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BellRing, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { usePostHog } from "@posthog/react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { HomeCardSkeleton } from "@/components/Skeleton";
import StateMessage, { ErrorState } from "@/components/StateMessage";
import { useAuth } from "@/context/AuthContext";
import { BEACHES_META, beachShortName, beachPlaceLabel } from "@/lib/constants";
import {
  listAlerts, enableAlert, disableAlert, deleteAlert, restoreAlert, ALERTS_CHANGED,
} from "@/lib/alerts";

// Lista de todos os alertas da pessoa, ligados e desligados (mesmo esquema da página Favoritas).
// Toggle liga/desliga sem tirar da lista; a lixeira exclui (com "Desfazer" no toast).
export default function AlertsPage() {
  const navigate = useNavigate();
  const posthog = usePostHog();
  const { user } = useAuth();
  const [alerts, setAlerts] = useState(null); // null = carregando
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);
  const [busy, setBusy] = useState(() => new Set());

  useEffect(() => {
    let cancelled = false;
    listAlerts(user.id)
      .then((rows) => { if (!cancelled) { setAlerts(rows); setError(false); } })
      .catch(() => { if (!cancelled) setError(true); });
    return () => { cancelled = true; };
  }, [user.id, reload]);

  useEffect(() => {
    const onChange = () => setReload((r) => r + 1);
    window.addEventListener(ALERTS_CHANGED, onChange);
    return () => window.removeEventListener(ALERTS_CHANGED, onChange);
  }, []);

  const setBusyFor = (beach, value) =>
    setBusy((prev) => {
      const next = new Set(prev);
      if (value) next.add(beach);
      else next.delete(beach);
      return next;
    });

  async function toggle(beach, enabled) {
    setBusyFor(beach, true);
    setAlerts((list) => list.map((a) => (a.beach_name === beach ? { ...a, enabled } : a)));
    try {
      if (enabled) await enableAlert(user.id, beach);
      else await disableAlert(user.id, beach);
      posthog?.capture(enabled ? "alert_enabled" : "alert_disabled", { beach, from: "alerts_page" });
    } catch {
      setAlerts((list) => list.map((a) => (a.beach_name === beach ? { ...a, enabled: !enabled } : a)));
      toast.error("Não deu pra salvar. Tenta de novo.");
    } finally {
      setBusyFor(beach, false);
    }
  }

  async function remove(alert) {
    const beach = alert.beach_name;
    const before = alerts;
    setAlerts((list) => list.filter((a) => a.beach_name !== beach));
    try {
      await deleteAlert(user.id, beach);
      posthog?.capture("alert_deleted", { beach });
      toast.success(`Alerta de ${beach} excluído.`, {
        action: {
          label: "Desfazer",
          onClick: async () => {
            try {
              await restoreAlert(user.id, beach, alert.enabled);
              posthog?.capture("alert_delete_undone", { beach });
              setReload((r) => r + 1);
            } catch {
              toast.error("Não deu pra desfazer. Liga de novo na página da praia.");
            }
          },
        },
      });
    } catch {
      setAlerts(before);
      toast.error("Não deu pra excluir. Tenta de novo.");
    }
  }

  const goToBeach = (beach) => {
    const slug = BEACHES_META[beach]?.slug;
    if (slug) navigate(`/praia/${slug}`);
  };

  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "0 0 80px" }}>
      <Header variant="beach" title="Alertas" onBack={() => navigate("/")} />

      <div style={{ padding: "16px 16px 0" }}>
        <p className="text-token-body" style={{ color: "var(--text-secondary)", margin: "0 0 var(--spacing-md)" }}>
          A gente te manda um e-mail às 7pm quando o dia seguinte estiver <strong>Bom</strong> nas praias com alerta ligado.
        </p>

        {error ? (
          <ErrorState onRetry={() => setReload((r) => r + 1)} />
        ) : alerts === null ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-sm)" }}>
            {[0, 1, 2].map((i) => <HomeCardSkeleton key={i} />)}
          </div>
        ) : alerts.length === 0 ? (
          <StateMessage
            icon={BellRing}
            title="Nenhum alerta ainda."
            description='Abre uma praia e toca em "Me avisa quando der Bom".'
          />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-sm)" }}>
            {alerts.map((a) => {
              const beach = a.beach_name;
              const meta = BEACHES_META[beach];
              return (
                <div
                  key={beach}
                  className="rounded-[var(--radius-minimal)] border bg-card shadow-sm"
                  style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)", padding: "var(--spacing-sm) var(--spacing-sm) var(--spacing-sm) var(--spacing-md)" }}
                >
                  <button
                    type="button"
                    onClick={() => goToBeach(beach)}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      minHeight: "var(--touch-target)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      background: "none",
                      border: "none",
                      padding: 0,
                      textAlign: "left",
                      cursor: "pointer",
                      opacity: a.enabled ? 1 : 0.5,
                    }}
                  >
                    <span className="text-headline font-token-bold text-[var(--text-primary)] whitespace-nowrap overflow-hidden text-ellipsis">
                      {beachShortName(beach)}
                    </span>
                    <span className="text-subtitle text-[var(--text-secondary)] mt-[var(--spacing-xs)]">
                      {meta ? beachPlaceLabel(beach) : ""}{a.enabled ? "" : " · Desligado"}
                    </span>
                  </button>
                  <Switch
                    checked={a.enabled}
                    disabled={busy.has(beach)}
                    onCheckedChange={(v) => toggle(beach, v)}
                    aria-label={a.enabled ? `Desligar alerta de ${beach}` : `Ligar alerta de ${beach}`}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => remove(a)}
                    aria-label={`Excluir alerta de ${beach}`}
                    className="h-[var(--touch-target)] w-[var(--touch-target)] text-[var(--text-secondary)]"
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
