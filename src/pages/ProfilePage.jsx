import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ErrorState } from "@/components/StateMessage";
import PhotoField from "@/components/profile/PhotoField";
import OptionList from "@/components/profile/OptionList";
import { useAuth } from "@/context/AuthContext";
import { useProfile } from "@/context/ProfileContext";
import { BOARD_OPTIONS, BOARD_EXCLUSIVE, LEVEL_OPTIONS, EXPERIENCE_OPTIONS, googleName, displayAvatar } from "@/lib/profile";

// Mesmo visual das abas Dia/Semana da página da praia.
const TAB_LIST = "w-full h-[var(--touch-target)] p-1 rounded-[var(--radius-rounded)] bg-[var(--surface-terciary)] gap-1";
const TAB_TRIGGER = "flex-1 h-full rounded-[var(--radius-rounded)] text-button font-token-bold text-[var(--text-secondary)] data-[state=active]:bg-[var(--surface-secondary)] data-[state=active]:text-[var(--text-invert)]";

function Section({ title, hint, children }) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
        <h2 className="text-token-headline" style={{ color: "var(--text-primary)", margin: 0 }}>{title}</h2>
        {hint && <p className="text-token-body" style={{ color: "var(--text-secondary)", margin: 0 }}>{hint}</p>}
      </div>
      {children}
    </section>
  );
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { status } = useProfile();

  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "0 0 120px" }}>
      <Header variant="beach" title="Meu perfil" onBack={() => navigate(-1)} />
      {status === "ready" ? <ProfileTabs />
        : status === "error" ? <ErrorState onRetry={() => window.location.reload()} />
        : null}
    </div>
  );
}

function ProfileTabs() {
  const { user } = useAuth();
  const { profile, updateProfile } = useProfile();

  // Meu perfil tem só o que é perfil. Favoritas e Alertas são páginas próprias no menu.
  // Aba na URL (?aba=surf): dá pra linkar direto e o voltar do navegador funciona.
  const [searchParams, setSearchParams] = useSearchParams();
  const tabs = ["perfil", "surf"];
  const tab = tabs.includes(searchParams.get("aba")) ? searchParams.get("aba") : "perfil";
  const setTab = (value) => setSearchParams(value === "perfil" ? {} : { aba: value }, { replace: true });

  const initial = {
    name: profile?.name || googleName(user),
    avatarUrl: profile?.avatar_url || null,
    boards: profile?.boards ?? [],
    level: profile?.level || null,
    experience: profile?.experience || null,
  };
  const [name, setName] = useState(initial.name);
  const [avatarUrl, setAvatarUrl] = useState(initial.avatarUrl);
  const [boards, setBoards] = useState(initial.boards);
  const [level, setLevel] = useState(initial.level);
  const [experience, setExperience] = useState(initial.experience);
  const [saved, setSaved] = useState(initial);
  const [saving, setSaving] = useState(false);

  // Perfil e Surf editam o mesmo registro: um "Salvar" só, que aparece quando há mudança.
  const dirty =
    name !== saved.name || avatarUrl !== saved.avatarUrl
    || boards.slice().sort().join() !== saved.boards.slice().sort().join() || level !== saved.level || experience !== saved.experience;

  async function handleSave() {
    setSaving(true);
    try {
      await updateProfile({
        name: name.trim() || null,
        avatar_url: avatarUrl,
        boards,
        level,
        experience,
        // Salvar o perfil aqui conta como onboarding concluído (o banner da home some).
        ...(profile?.onboarded_at ? {} : { onboarded_at: new Date().toISOString() }),
      });
      setSaved({ name, avatarUrl, boards, level, experience });
      toast.success("Perfil salvo");
    } catch {
      toast.error("Não deu pra salvar seu perfil. Tenta de novo.");
    } finally {
      setSaving(false);
    }
  }

  // A foto fica acima das abas, então o "Salvar" aparece em qualquer aba quando há mudança.
  const showSave = dirty;

  return (
    <Tabs value={tab} onValueChange={setTab}>
      {/* Foto fica fora das abas: é a identidade da página, visível em qualquer aba. */}
      <div style={{ padding: "var(--spacing-lg) 16px 0" }}>
        <PhotoField
          userId={user.id}
          src={avatarUrl || displayAvatar(null, user)}
          name={name}
          onUploaded={setAvatarUrl}
        />
      </div>

      <div style={{ padding: "var(--spacing-md) var(--spacing-md) 0" }}>
        <TabsList className={TAB_LIST}>
          <TabsTrigger value="perfil" className={TAB_TRIGGER}>Perfil</TabsTrigger>
          <TabsTrigger value="surf" className={TAB_TRIGGER}>Surf</TabsTrigger>
        </TabsList>
      </div>

      <div style={{ padding: "var(--spacing-lg) 16px 0" }}>
        <TabsContent value="perfil" className="mt-0">
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-lg)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
              <label htmlFor="profile-name" className="text-token-body-bold" style={{ color: "var(--text-primary)" }}>Nome</label>
              <Input
                id="profile-name"
                type="text"
                autoComplete="name"
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12"
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
              <span className="text-token-body-bold" style={{ color: "var(--text-primary)" }}>E-mail</span>
              <span className="text-token-body" style={{ color: "var(--text-secondary)" }}>{user.email}</span>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="surf" className="mt-0">
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-lg)" }}>
            <Section title="Prancha que você usa" hint="Usa mais de uma? Marca todas.">
              <OptionList label="Prancha" options={BOARD_OPTIONS} multiple values={boards} exclusive={BOARD_EXCLUSIVE} onChange={setBoards} />
            </Section>
            <Section title="Seu nível no surf">
              <OptionList label="Nível no surf" options={LEVEL_OPTIONS} scale value={level} onChange={setLevel} />
            </Section>
            <Section title="Há quanto tempo você surfa">
              <OptionList label="Tempo de surf" options={EXPERIENCE_OPTIONS} value={experience} onChange={setExperience} />
            </Section>
          </div>
        </TabsContent>

      </div>

      {showSave && (
        <div
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            background: "var(--surface-primary)",
            borderTop: "1px solid var(--border-primary)",
            padding: "var(--spacing-md)",
            paddingBottom: "max(var(--spacing-md), env(safe-area-inset-bottom))",
          }}
        >
          <div style={{ maxWidth: 648, margin: "0 auto" }}>
            <Button size="xl" className="w-full" onClick={handleSave} disabled={saving}>
              {saving ? "Salvando…" : "Salvar"}
            </Button>
          </div>
        </div>
      )}
    </Tabs>
  );
}
