import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { toast } from "sonner";
import { usePostHog } from "@posthog/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StepProgress from "@/components/profile/StepProgress";
import PhotoField from "@/components/profile/PhotoField";
import BeachPicker from "@/components/profile/BeachPicker";
import OptionList from "@/components/profile/OptionList";
import LocationIllustration from "@/components/profile/LocationIllustration";
import Private from "@/components/Private";
import PrivacyNote from "@/components/PrivacyNote";
import ProfileAvatar from "@/components/profile/ProfileAvatar";
import BeachCard from "@/components/BeachCard";
import { HomeCardSkeleton } from "@/components/Skeleton";
import { BEACHES_META, CONDITIONS } from "@/lib/constants";
import { fetchForecastAll } from "@/lib/api";
import { getToday } from "@/lib/dates";
import { getStaleList, saveCachedList } from "@/lib/listCache";
import { useAuth } from "@/context/AuthContext";
import { useProfile } from "@/context/ProfileContext";
import { useFavorites } from "@/hooks/useFavorites";
import { getCachedCoords, requestLocation, locationErrorKind, watchLocationPermission } from "@/hooks/useGeolocation";
import { BOARD_OPTIONS, BOARD_EXCLUSIVE, LEVEL_OPTIONS, EXPERIENCE_OPTIONS, googleName, displayAvatar } from "@/lib/profile";

const STEPS = [
  { key: "name", title: "Como a gente te chama?" },
  {
    key: "location",
    title: "Quer ver as praias perto de você?",
    hint: "Com a sua localização, a gente sugere as praias mais próximas e organiza a home por distância.",
  },
  { key: "beaches", title: "Onde você costuma surfar?", hint: "Elas entram nas suas Favoritas, no topo da home." },
  { key: "board", title: "Qual prancha você usa?", hint: "Usa mais de uma? Marca todas." },
  { key: "level", title: "Qual é o seu nível no surf?" },
  { key: "experience", title: "Há quanto tempo você surfa?" },
];

const LOCATION_MESSAGES = {
  blocked: "A localização tá bloqueada pra este site. Clica no cadeado ao lado do endereço, libera a localização e o botão volta. Ou segue sem.",
  unavailable: "Não deu pra achar sua localização. Confere se ela tá ligada no aparelho (no Mac: Ajustes do Sistema › Privacidade e Segurança › Serviços de Localização, pro seu navegador).",
  timeout: "Demorou demais pra achar sua localização. Tenta de novo.",
};

export default function OnboardingPage() {
  const { status } = useProfile();
  // Espera o perfil (ou o erro dele) para preencher os campos já na primeira renderização.
  if (status !== "ready" && status !== "error") return null;
  return <OnboardingFlow />;
}

function OnboardingFlow() {
  const navigate = useNavigate();
  const location = useLocation();
  const posthog = usePostHog();
  const { user } = useAuth();
  const { profile, updateProfile } = useProfile();
  const { favorites, loading: favLoading, toggle } = useFavorites();
  const dest = location.state?.dest || "/";
  // Vindo do Perfil: `startAt` abre direto num passo (sem a tela inicial);
  // `editOnly` edita só aquele passo, salva e volta para o destino.
  const startAt = location.state?.startAt || null;
  const editOnly = Boolean(location.state?.editOnly);

  // Quem já liberou a localização não vê o passo dela.
  const [steps] = useState(() => (getCachedCoords() ? STEPS.filter((s) => s.key !== "location") : STEPS));
  const [startIndex] = useState(() => Math.max(0, steps.findIndex((s) => s.key === startAt)));
  const [step, setStep] = useState(startIndex);
  // idle | asking | blocked | unavailable | timeout
  const [geoState, setGeoState] = useState("idle");
  const [skipped, setSkipped] = useState([]);
  const [name, setName] = useState(() => profile?.name || googleName(user));
  // Foto enviada pelo usuário; sem ela, mostra a do Google.
  const [avatarUrl, setAvatarUrl] = useState(() => profile?.avatar_url || null);
  const [boards, setBoards] = useState(() => profile?.boards ?? []);
  const [level, setLevel] = useState(() => profile?.level || null);
  const [experience, setExperience] = useState(() => profile?.experience || null);
  const [finishing, setFinishing] = useState(false);
  // Tela final de boas-vindas (só para quem concluiu; quem pulou tudo vai direto ao destino).
  const [welcome, setWelcome] = useState(false);
  // Tela inicial: a pessoa escolhe começar ou deixar para depois.
  const [intro, setIntro] = useState(!startAt);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (editOnly) return; // editar um item do Perfil não conta como onboarding iniciado
    posthog?.capture("onboarding_started", {
      from: startAt ? "profile" : "login",
      method: user?.app_metadata?.provider === "google" ? "google" : "email",
    });
  }, [posthog, user]);

  useEffect(() => { window.scrollTo(0, 0); }, [step]);

  // Se o site já está bloqueado, o navegador não mostra o pedido de novo: avisa antes do clique.
  // E se a pessoa liberar pelo cadeado, o botão volta a funcionar sem recarregar.
  const onLocationStep = steps[step]?.key === "location";
  useEffect(() => {
    if (!onLocationStep) return;
    return watchLocationPermission((state) => {
      setGeoState((prev) => {
        if (state === "denied") return "blocked";
        return prev === "blocked" ? "idle" : prev;
      });
    });
  }, [onLocationStep]);

  const current = steps[step];
  const isLast = step === steps.length - 1;

  // Salva o passo em segundo plano; se falhar, o save final tenta de novo com tudo.
  // Devolve a promessa para o modo de edição esperar o save antes de voltar.
  function saveStep(key) {
    const patch =
      key === "name" ? { name: name.trim() || null, avatar_url: avatarUrl }
      : key === "board" ? { boards }
      : key === "level" ? { level }
      : key === "experience" ? { experience }
      : null;
    return patch ? updateProfile(patch) : Promise.resolve();
  }

  async function finish(skippedSteps) {
    setFinishing(true);
    const allSkipped = skippedSteps.length === steps.length;
    const now = new Date().toISOString();
    const patch = {
      ...(skippedSteps.includes("name") ? {} : { name: name.trim() || null, avatar_url: avatarUrl }),
      ...(skippedSteps.includes("board") ? {} : { boards }),
      ...(skippedSteps.includes("level") ? {} : { level }),
      ...(skippedSteps.includes("experience") ? {} : { experience }),
      ...(allSkipped ? { skipped_at: now } : { onboarded_at: now }),
    };
    try {
      await updateProfile(patch).catch(() => updateProfile(patch));
    } catch {
      toast.error("Não deu pra salvar seu perfil. Tenta de novo em Perfil, no menu.");
    }
    if (allSkipped) {
      posthog?.capture("onboarding_skipped");
    } else {
      posthog?.capture("onboarding_completed", {
        favorites_count: favorites.size,
        boards: skippedSteps.includes("board") ? [] : boards,
        level: skippedSteps.includes("level") ? null : level,
        experience: skippedSteps.includes("experience") ? null : experience,
        has_custom_photo: Boolean(avatarUrl),
        skipped_steps: skippedSteps.length,
      });
      setFinishing(false);
      setWelcome(true);
      return;
    }
    navigate(dest, { replace: true });
  }

  async function askLocation() {
    setGeoState("asking");
    try {
      await requestLocation();
      posthog?.capture("onboarding_location", { granted: true });
      setGeoState("idle");
      advance(false);
    } catch (err) {
      const kind = locationErrorKind(err);
      posthog?.capture("onboarding_location", { granted: false, reason: kind });
      setGeoState(kind);
    }
  }

  async function saveAndReturn() {
    setFinishing(true);
    try {
      await saveStep(current.key);
      posthog?.capture("profile_item_edited", { item: current.key });
      toast.success("Perfil atualizado");
    } catch {
      toast.error("Não deu pra salvar. Tenta de novo.");
      setFinishing(false);
      return;
    }
    leaveToPrevious();
  }

  // Volta para a tela de onde a pessoa veio (o Perfil), sem empilhar outra cópia dela.
  // Se não houver histórico (link direto), vai para o destino.
  function leaveToPrevious() {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate(dest, { replace: true });
  }

  // Seta de voltar: edição e "Completar perfil" voltam ao Perfil no primeiro passo;
  // no onboarding normal, o primeiro passo volta para a tela inicial.
  function goBack() {
    if (editOnly || (startAt && step === startIndex)) leaveToPrevious();
    else if (step === 0) setIntro(true);
    else setStep(step - 1);
  }

  function advance(wasSkipped) {
    if (editOnly) {
      if (wasSkipped) leaveToPrevious();
      else saveAndReturn();
      return;
    }
    const nextSkipped = wasSkipped
      ? [...skipped.filter((k) => k !== current.key), current.key]
      : skipped.filter((k) => k !== current.key);
    setSkipped(nextSkipped);
    posthog?.capture("onboarding_step_completed", { step: step + 1, skipped: wasSkipped });
    if (!wasSkipped) saveStep(current.key).catch(() => {});
    if (isLast) finish(nextSkipped);
    else setStep(step + 1);
  }

  const continueDisabled =
    finishing
    || geoState === "asking"
    || (current.key === "board" && boards.length === 0)
    || (current.key === "level" && !level)
    || (current.key === "experience" && !experience);

  async function skipFromIntro() {
    setFinishing(true);
    posthog?.capture("onboarding_skipped", { at: "intro" });
    // Conta como pulado: não abre de novo no login; o banner da home convida depois.
    await updateProfile({ skipped_at: new Date().toISOString() }).catch(() => {});
    navigate(dest, { replace: true });
  }

  if (intro) {
    return (
      <IntroScreen
        name={name.trim().split(/\s+/)[0]}
        avatar={avatarUrl || displayAvatar(null, user)}
        busy={finishing}
        onStart={() => {
          posthog?.capture("onboarding_intro_started");
          setIntro(false);
        }}
        onSkip={skipFromIntro}
      />
    );
  }

  if (welcome) {
    return (
      <WelcomeScreen
        name={name.trim().split(/\s+/)[0]}
        avatar={avatarUrl || displayAvatar(null, user)}
        favorites={favorites}
        dest={dest}
      />
    );
  }

  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "16px 16px 120px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "var(--spacing-md)" }}>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full h-[var(--touch-target)] w-[var(--touch-target)] [&_svg]:!size-[22px]"
            onClick={goBack}
            aria-label="Voltar"
          >
            <ChevronLeft size={22} />
          </Button>
        {!editOnly && (
          <Button
            variant="ghost"
            onClick={() => advance(true)}
            disabled={finishing}
            className="h-[var(--touch-target)] text-[var(--text-secondary)]"
          >
            Pular
          </Button>
        )}
      </div>

      {!editOnly && <StepProgress total={steps.length} current={step} />}

      <div style={{ marginTop: "var(--spacing-lg)", marginBottom: "var(--spacing-lg)", display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
        <h1 className="text-token-title-sm" style={{ color: "var(--text-primary)", margin: 0 }}>{current.title}</h1>
        {current.hint && (
          <p className="text-token-body" style={{ color: "var(--text-secondary)", margin: 0 }}>{current.hint}</p>
        )}
      </div>

      {current.key === "name" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-lg)" }}>
          <PhotoField
            userId={user.id}
            src={avatarUrl || displayAvatar(null, user)}
            name={name}
            onUploaded={setAvatarUrl}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
            <label htmlFor="onb-name" className="text-token-body-bold" style={{ color: "var(--text-primary)" }}>Nome</label>
            <Input
              id="onb-name"
              type="text"
              autoComplete="name"
              placeholder="Seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12"
            />
          </div>
        </div>
      )}

      {current.key === "location" && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--spacing-md)", paddingTop: "var(--spacing-lg)" }}>
          <LocationIllustration />
          {LOCATION_MESSAGES[geoState] && (
            <p role="alert" className="text-token-body" style={{ color: "var(--text-secondary)", margin: 0, textAlign: "center", maxWidth: 360 }}>
              {LOCATION_MESSAGES[geoState]}
            </p>
          )}
        </div>
      )}

      {current.key === "beaches" && (
        <BeachPicker
          selected={favorites}
          onToggle={toggle}
          loading={favLoading}
          allowLocationRequest={false}
        />
      )}

      {current.key === "board" && (
        <OptionList label={current.title} options={BOARD_OPTIONS} multiple values={boards} exclusive={BOARD_EXCLUSIVE} onChange={setBoards} />
      )}

      {current.key === "level" && (
        <OptionList label={current.title} options={LEVEL_OPTIONS} value={level} onChange={setLevel} />
      )}

      {current.key === "experience" && (
        <OptionList label={current.title} options={EXPERIENCE_OPTIONS} value={experience} onChange={setExperience} />
      )}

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
          {current.key === "location" && geoState !== "blocked" ? (
            <Button size="xl" className="w-full" onClick={askLocation} disabled={continueDisabled}>
              {geoState === "asking" ? "Buscando localização…"
                : geoState === "idle" ? "Usar minha localização"
                : "Tentar de novo"}
            </Button>
          ) : (
            <Button size="xl" className="w-full" onClick={() => advance(false)} disabled={continueDisabled}>
              {editOnly ? (finishing ? "Salvando…" : "Salvar") : isLast ? "Concluir" : "Continuar"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// Ordem de "melhor hoje" para escolher o destino do botão: Bom > Marola > Storm > Flat
// (a mesma das melhores horas na página da praia: Storm não é "melhor pra surfar").
const BEST_TODAY = { bom: 0, marola: 1, storm: 2, flat: 3 };

// Tela final: saudação + veredito de hoje das favoritas + botão para a melhor delas.
function WelcomeScreen({ name, avatar, favorites, dest }) {
  const navigate = useNavigate();
  const posthog = usePostHog();
  const today = getToday();
  const [beaches, setBeaches] = useState(() => getStaleList(today));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (favorites.size === 0) return;
    const controller = new AbortController();
    fetchForecastAll(today, controller.signal)
      .then(({ beaches: list, total, loaded }) => {
        setBeaches(list);
        saveCachedList(today, list, { complete: loaded === total });
      })
      .catch((err) => { if (err.name !== "AbortError" && !getStaleList(today)) setFailed(true); });
    return () => controller.abort();
  }, [favorites.size, today]);

  const favToday = (beaches ?? [])
    .filter((b) => favorites.has(b.beach))
    .sort((a, b) => (BEST_TODAY[a.cond] ?? 9) - (BEST_TODAY[b.cond] ?? 9))
    .slice(0, 3);
  const best = favToday[0];
  const loading = favorites.size > 0 && !beaches && !failed;

  const openBeach = (beach, from) => {
    const slug = BEACHES_META[beach]?.slug;
    posthog?.capture("onboarding_welcome_cta", { target: "beach", beach, from });
    navigate(slug ? `/praia/${slug}` : "/", { replace: true });
  };

  const goHome = () => {
    posthog?.capture("onboarding_welcome_cta", { target: "home" });
    navigate(dest, { replace: true });
  };

  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "40px 16px 120px" }}>
      <ProfileAvatar src={avatar} name={name} size={72} />
      <h1 className="text-token-title-sm" style={{ color: "var(--text-primary)", margin: "var(--spacing-md) 0 var(--spacing-xs)" }}>
        {name ? <>Tudo pronto, <Private>{name}</Private>!</> : "Tudo pronto!"}
      </h1>
      <p className="text-token-body" style={{ color: "var(--text-secondary)", margin: "0 0 var(--spacing-lg)" }}>
        {favorites.size === 0
          ? "Abre uma praia e toca em ♥ Favoritar pra ela aparecer no topo da home."
          : failed
            ? "Suas Favoritas já estão no topo da home."
            : "Suas Favoritas já estão no topo da home. Olha como tá o mar hoje:"}
      </p>

      {favorites.size > 0 && !failed && (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-sm)" }}>
          {loading
            ? [0, 1].map((i) => <HomeCardSkeleton key={i} />)
            : favToday.map((b) => {
              const meta = BEACHES_META[b.beach];
              return (
                <BeachCard
                  key={b.beach}
                  name={b.beach}
                  city={meta?.city}
                  state={meta?.state}
                  country={meta?.country}
                  condition={b.cond}
                  label={CONDITIONS[b.cond]?.label}
                  onClick={() => openBeach(b.beach, "card")}
                />
              );
            })}
        </div>
      )}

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
          <Button
            size="xl"
            className="w-full"
            disabled={loading}
            onClick={() => (best ? openBeach(best.beach, "button") : goHome())}
          >
            {best ? `Ver ${best.beach}` : "Ver as praias"}
          </Button>
        </div>
      </div>
    </div>
  );
}

// Tela inicial: convite para montar o perfil, com a opção de deixar para depois.
function IntroScreen({ name, avatar, busy, onStart, onSkip }) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 680,
        margin: "0 auto",
        // Altura da tela menos o rodapé fixo: o conteúdo fica centralizado no espaço visível.
        minHeight: "calc(100dvh - 150px)",
        padding: "40px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: "var(--spacing-md)",
      }}
    >
      <ProfileAvatar src={avatar} name={name} size={96} />
      <h1 className="text-token-title" style={{ color: "var(--text-primary)", margin: 0, maxWidth: 520 }}>
        {name ? <>Oi, <Private>{name}</Private>! Bora deixar o Ondina do seu jeito?</> : "Oi! Bora deixar o Ondina do seu jeito?"}
      </h1>
      <p className="text-token-headline" style={{ color: "var(--text-secondary)", margin: 0, maxWidth: 480, fontWeight: "var(--font-weight-regular)" }}>
        A gente pergunta suas praias, sua prancha e seu nível no surf. Suas praias favoritas vão pro topo da home.
      </p>
      {/* Quem entra pelo balão do Google não passa pelo aviso das telas de login. */}
      <PrivacyNote lead="Seus dados são usados como explica a" className="" />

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
        <div style={{ maxWidth: 648, margin: "0 auto", display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
          <Button size="xl" className="w-full" onClick={onStart} disabled={busy}>
            Começar
          </Button>
          <Button variant="ghost" size="xl" className="w-full text-[var(--text-secondary)]" onClick={onSkip} disabled={busy}>
            Agora não
          </Button>
        </div>
      </div>
    </div>
  );
}
