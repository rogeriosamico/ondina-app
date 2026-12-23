import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, ChevronRight, Circle, LogOut, ShieldCheck, Trash2 } from "lucide-react";
import { usePostHog } from "@posthog/react";
import { toast } from "sonner";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { List, ListItem } from "@/components/ui/list";
import { ErrorState } from "@/components/StateMessage";
import DeleteAccountModal from "@/components/DeleteAccountModal";
import Private from "@/components/Private";
import ProfileAvatar from "@/components/profile/ProfileAvatar";
import { useAuth } from "@/context/AuthContext";
import { useProfile } from "@/context/ProfileContext";
import { signOut } from "@/lib/auth";
import { PRIVACY_PATH } from "@/lib/privacy";
import { BOARD_OPTIONS, LEVEL_OPTIONS, EXPERIENCE_OPTIONS, displayName, displayAvatar } from "@/lib/profile";

// Perfil: resumo (nunca formulário solto). Cada item abre o passo do onboarding
// correspondente no modo de edição. Quando falta algo, um cartão mostra o progresso
// ("Seu perfil tá 60% completo") com o que falta e um CTA para completar.
// Favoritas e Alertas não entram aqui: são páginas próprias no menu.
// No fim, o bloco "Conta" (e-mail, sair, excluir) vira página própria quando crescer.

const labelOf = (options, value) => options.find((o) => o.value === value)?.label;

export default function ProfilePage() {
  const navigate = useNavigate();
  const { status } = useProfile();

  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "0 0 80px" }}>
      <Header variant="beach" title="Perfil" onBack={() => navigate("/")} />
      {status === "ready" ? <ProfileSummary />
        : status === "error" ? <ErrorState onRetry={() => window.location.reload()} />
        : null}
      {/* Mesmo se o perfil não carregar: sair e excluir a conta não dependem dele. */}
      {(status === "ready" || status === "error") && <AccountSection />}
    </div>
  );
}

function AccountSection() {
  const navigate = useNavigate();
  const posthog = usePostHog();
  const { user } = useAuth();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    toast.success("Logout Realizado. Até logo!");
  };

  const openDelete = () => {
    posthog?.capture("account_delete_opened");
    setDeleteOpen(true);
  };

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)", padding: "var(--spacing-lg) 16px 0" }}>
      <h2 className="text-headline font-token-bold" style={{ color: "var(--text-primary)", margin: 0 }}>Conta</h2>
      <List>
        <ListItem label="E-mail" title={<Private>{user?.email}</Private>} />
        <ListItem icon={ShieldCheck} title="Política de privacidade" chevron onClick={() => navigate(PRIVACY_PATH)} />
        <ListItem icon={LogOut} title="Sair" onClick={handleSignOut} />
        <ListItem icon={Trash2} title="Excluir conta" tone="danger" chevron onClick={openDelete} />
      </List>
      <DeleteAccountModal open={deleteOpen} onClose={() => setDeleteOpen(false)} />
    </section>
  );
}

function ProfileSummary() {
  const navigate = useNavigate();
  const posthog = usePostHog();
  const { user } = useAuth();
  const { profile } = useProfile();

  const name = displayName(profile, user);
  const avatar = displayAvatar(profile, user);
  const boards = profile?.boards ?? [];

  // Itens do perfil, na ordem do onboarding. Nome e foto do Google já contam:
  // o progresso nunca começa do zero.
  const items = [
    { key: "name", label: "Nome", done: Boolean(profile?.name || user?.user_metadata?.full_name || user?.user_metadata?.name), value: <Private>{name}</Private> },
    { key: "photo", step: "name", label: "Foto", done: Boolean(avatar), value: avatar ? "Adicionada" : null },
    { key: "board", label: "Prancha", done: boards.length > 0, value: boards.map((b) => labelOf(BOARD_OPTIONS, b)).filter(Boolean).join(", ") },
    { key: "level", label: "Nível no surf", done: Boolean(profile?.level), value: labelOf(LEVEL_OPTIONS, profile?.level) },
    { key: "experience", label: "Tempo de surf", done: Boolean(profile?.experience), value: labelOf(EXPERIENCE_OPTIONS, profile?.experience) },
  ];
  const doneCount = items.filter((i) => i.done).length;
  const percent = Math.round((doneCount / items.length) * 100);
  const missing = items.filter((i) => !i.done);

  const edit = (item, from) => {
    const step = item.step || item.key;
    posthog?.capture("profile_item_opened", { item: item.key, from });
    navigate("/bem-vindo", { state: { startAt: step, editOnly: true, dest: "/perfil" } });
  };

  const complete = () => {
    const first = missing[0];
    posthog?.capture("profile_complete_clicked", { percent, first: first?.key });
    navigate("/bem-vindo", { state: { startAt: first?.step || first?.key, dest: "/perfil" } });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-lg)", padding: "var(--spacing-lg) 16px 0" }}>
      {/* Identidade */}
      <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-md)" }}>
        <ProfileAvatar src={avatar} name={name} size={72} />
        <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
          <span className="text-token-title-sm" style={{ color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {name ? <Private>{name}</Private> : "Sem nome"}
          </span>
          <span className="text-token-body" style={{ color: "var(--text-secondary)", overflow: "hidden", textOverflow: "ellipsis" }}>
            <Private>{user.email}</Private>
          </span>
        </div>
      </div>

      {/* Progresso (só quando falta algo) */}
      {missing.length > 0 && (
        <section
          style={{
            background: "var(--surface-secondary)",
            color: "var(--text-invert)",
            borderRadius: "var(--radius-minimal)",
            padding: "var(--spacing-md)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--spacing-md)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-sm)" }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "var(--spacing-sm)" }}>
              <span className="text-token-body-bold">Seu perfil tá {percent}% completo</span>
              <span className="text-token-subtitle" style={{ opacity: 0.8, whiteSpace: "nowrap" }}>
                {doneCount} de {items.length}
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
              aria-label="Perfil completo"
              style={{ height: 6, borderRadius: 999, background: "rgba(247, 247, 247, 0.2)", overflow: "hidden" }}
            >
              <div style={{ width: `${percent}%`, height: "100%", borderRadius: 999, background: "var(--text-invert)" }} />
            </div>
          </div>

          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column" }}>
            {items.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  disabled={item.done}
                  onClick={() => edit(item, "checklist")}
                  style={{
                    width: "100%",
                    minHeight: "var(--touch-target)",
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--spacing-sm)",
                    background: "none",
                    border: "none",
                    padding: 0,
                    color: "var(--text-invert)",
                    textAlign: "left",
                    cursor: item.done ? "default" : "pointer",
                    opacity: item.done ? 0.6 : 1,
                  }}
                >
                  {item.done
                    ? <Check size={18} aria-hidden="true" />
                    : <Circle size={18} aria-hidden="true" />}
                  <span className={item.done ? "text-token-body" : "text-token-body-bold"} style={{ flex: 1, textDecoration: item.done ? "line-through" : "none" }}>
                    {item.label}
                  </span>
                  {!item.done && <ChevronRight size={18} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ul>

          <Button variant="secondary" size="xl" className="w-full text-[var(--text-primary)]" onClick={complete}>
            Completar perfil
          </Button>
        </section>
      )}

      {/* Resumo: cada linha abre o passo correspondente para editar */}
      <List>
        {items.map((item) => (
          <ListItem
            key={item.key}
            label={item.label}
            title={item.done ? item.value : "Não preenchido"}
            empty={!item.done}
            action={item.done ? "Editar" : "Adicionar"}
            chevron
            onClick={() => edit(item, "summary")}
          />
        ))}
      </List>
    </div>
  );
}
