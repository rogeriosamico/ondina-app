import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { usePostHog } from "@posthog/react";
import { Search, Calendar, X } from "lucide-react";
import Header from "@/components/Header";
import { useAuth } from "@/context/AuthContext";
import { useProfile } from "@/context/ProfileContext";
import { useFavorites } from "@/hooks/useFavorites";
import { HomeCardSkeleton } from "@/components/Skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BeachCard from "@/components/BeachCard";
import StateMessage, { ErrorState } from "@/components/StateMessage";
import DateFilterModal from "@/components/DateFilterModal";
import { BEACHES, BEACHES_META, CONDITIONS, COND_DESCS, COND_ORDER } from "@/lib/constants";
import { fetchForecastAll } from "@/lib/api";
import { getToday, parseDateLabel } from "@/lib/dates";
import { getCachedList, saveCachedList } from "@/lib/listCache";
import { useGeolocation } from "@/hooks/useGeolocation";
import { haversineKm } from "@/lib/geo";
import { normalize, matchesBeach } from "@/lib/search";
import { getRecentBeaches } from "@/lib/visitorMemory";

const BANNER_DISMISSED_KEY = "profile_banner_dismissed_at";
const BANNER_SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;

function bannerSnoozed() {
  const ts = Number(localStorage.getItem(BANNER_DISMISSED_KEY));
  return Boolean(ts) && Date.now() - ts < BANNER_SNOOZE_MS;
}

// Galeria da home: título + lista vertical de cards, igual para Favoritas,
// Vistas recentemente e Todas as praias.
function Gallery({ title, children }) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-sm)" }}>
      <h2 className="text-token-body-bold" style={{ color: "var(--text-secondary)", margin: 0 }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function HomeScreen() {
  const navigate = useNavigate();
  const { user, openAuthModal } = useAuth();
  const { profile, status: profileStatus } = useProfile();
  const [bannerHidden, setBannerHidden] = useState(bannerSnoozed);
  const { favorites, loading: favLoading } = useFavorites();
  const posthog = usePostHog();
  const [recentNames] = useState(getRecentBeaches);
  const currentHour = new Date().getHours();
  const todayIso = getToday();
  const { status: geoStatus, coords, cityLabel } = useGeolocation();

  const [query, setQuery] = useState("");
  const [selectedDay, setSelectedDay] = useState(() => {
    const saved = sessionStorage.getItem("selected_day");
    return saved && saved >= todayIso ? saved : todayIso;
  });
  const [rawBeaches, setRawBeaches] = useState([]);
  const [listLoading, setListLoading] = useState(false);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    sessionStorage.setItem("selected_day", selectedDay);
  }, [selectedDay]);

  useEffect(() => {
    const controller = new AbortController();

    const cached = getCachedList(selectedDay);
    if (cached) {
      setRawBeaches(cached);
      setListLoading(false);
    } else {
      setListLoading(true);
      setRawBeaches([]);
    }
    setError(false);

    fetchForecastAll(selectedDay, controller.signal)
      .then(({ beaches, total, loaded }) => {
        setRawBeaches(beaches);
        setListLoading(false);
        if (loaded === total) saveCachedList(selectedDay, beaches);
      })
      .catch(err => {
        if (err.name === "AbortError") return;
        setListLoading(false);
        if (!getCachedList(selectedDay)) setError(true);
      });

    return () => controller.abort();
  }, [selectedDay, retryCount]);

  const sortedBeaches = [...rawBeaches].sort((a, b) => {
    if (coords) {
      const ma = BEACHES_META[a.beach], mb = BEACHES_META[b.beach];
      const distDiff =
        haversineKm(coords.lat, coords.lng, ma.lat, ma.lng) -
        haversineKm(coords.lat, coords.lng, mb.lat, mb.lng);
      if (distDiff !== 0) return distDiff;
    }
    return (COND_ORDER[a.cond] ?? 99) - (COND_ORDER[b.cond] ?? 99);
  });

  const q = normalize(query.trim());
  const filtered = q ? sortedBeaches.filter(b => matchesBeach(b.beach, q)) : sortedBeaches;

  // Galerias da home (sem busca): Favoritas e Vistas recentemente em carrossel,
  // Todas as praias como lista. Recentes não repete as favoritas; Todas as praias é o catálogo completo.
  const showGalleries = !q;
  const favBeaches = filtered.filter(b => favorites.has(b.beach));
  const byName = Object.fromEntries(filtered.map(b => [b.beach, b]));
  const recentBeaches = recentNames
    .filter(n => !favorites.has(n))
    .map(n => byName[n])
    .filter(Boolean);
  // Favoritas vazia vira convite; espera as favoritas carregarem para não piscar.
  const showFavoritesEmpty = !favLoading && favBeaches.length === 0;

  const listReady = rawBeaches.length > 0;

  // Quem pulou ou não terminou o onboarding: convite discreto para completar (some por 7 dias no ×).
  const showProfileBanner = user && profileStatus === "ready" && !profile?.onboarded_at && !bannerHidden;
  const dismissBanner = () => {
    localStorage.setItem(BANNER_DISMISSED_KEY, String(Date.now()));
    setBannerHidden(true);
    posthog?.capture("profile_banner_dismissed");
  };
  useEffect(() => {
    if (showGalleries && showFavoritesEmpty && !user && listReady) {
      posthog?.capture("login_intent_shown", { trigger: "favorites_empty" });
    }
  }, [showGalleries, showFavoritesEmpty, user, listReady]);

  const loginFromFavoritesEmpty = () => {
    posthog?.capture("login_intent_clicked", { trigger: "favorites_empty" });
    localStorage.setItem("authFrom", "/");
    openAuthModal("login");
  };

  const goToBeach = (beachName) => {
    const slug = BEACHES_META[beachName]?.slug;
    if (!slug) return;
    const params = selectedDay !== todayIso ? `?data=${selectedDay}` : "";
    navigate(`/praia/${slug}${params}`);
  };

  // Abre a praia a partir de uma galeria (mede qual galeria leva às praias).
  const renderGalleryCard = (gallery) => (b) => {
    const meta = BEACHES_META[b.beach];
    return (
      <BeachCard
        key={b.beach}
        name={b.beach}
        state={meta?.state}
        country={meta?.country}
        condition={b.cond}
        label={CONDITIONS[b.cond]?.label}
        onClick={() => {
          posthog?.capture("gallery_beach_opened", { gallery, beach: b.beach });
          goToBeach(b.beach);
        }}
      />
    );
  };

  const favoritesEmpty = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "var(--spacing-xs)",
        padding: "var(--spacing-md)",
        border: "1.5px dashed var(--border-primary)",
        borderRadius: "var(--radius-minimal)",
      }}
    >
      {user ? (
        <span className="text-token-body" style={{ color: "var(--text-secondary)" }}>
          Abre uma praia e toca em ♥ Favoritar pra ela aparecer aqui.
        </span>
      ) : (
        <>
          <span className="text-token-body-bold" style={{ color: "var(--text-primary)" }}>
            As praias que você favoritar aparecem aqui.
          </span>
          <span className="text-token-body" style={{ color: "var(--text-secondary)" }}>
            Pra favoritar, entra ou cria sua conta. É grátis.
          </span>
          <Button
            variant="outline"
            className="mt-[var(--spacing-sm)] text-[var(--text-primary)]"
            onClick={loginFromFavoritesEmpty}
          >
            Entrar ou cadastrar
          </Button>
        </>
      )}
    </div>
  );

  const renderCard = (b) => {
    const meta = BEACHES_META[b.beach];
    const h = b.hours?.[currentHour];
    return (
      <BeachCard
        key={b.beach}
        name={b.beach}
        state={meta?.state}
        country={meta?.country}
        height={h?.height}
        condition={b.cond}
        label={CONDITIONS[b.cond]?.label}
        onClick={() => goToBeach(b.beach)}
      />
    );
  };

  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "40px 16px 80px" }}>
      <Header
        variant={geoStatus === "granted" ? "location" : "default"}
        locationLabel={cityLabel}
      />

      {showProfileBanner && (
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "var(--spacing-sm)",
            border: "1px solid var(--border-primary)",
            borderRadius: "var(--radius-minimal)",
            padding: "var(--spacing-md)",
            marginBottom: "var(--spacing-md)",
          }}
        >
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
            <span className="text-token-body-bold" style={{ color: "var(--text-primary)" }}>Complete seu perfil</span>
            <span className="text-token-body" style={{ color: "var(--text-secondary)" }}>
              Escolhe suas favoritas e conta um pouco do seu surf.
            </span>
            <Button
              variant="outline"
              className="self-start mt-[var(--spacing-sm)] text-[var(--text-primary)]"
              onClick={() => {
                posthog?.capture("profile_banner_clicked");
                navigate("/bem-vindo", { state: { dest: "/" } });
              }}
            >
              Completar
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={dismissBanner}
            aria-label="Dispensar"
            className="h-[var(--touch-target)] w-[var(--touch-target)] -mt-[var(--spacing-sm)] -mr-[var(--spacing-sm)]"
          >
            <X size={18} />
          </Button>
        </div>
      )}

      <div style={{ marginBottom: "var(--spacing-lg)" }}>
        <div style={{ display: "flex", gap: "var(--spacing-sm)", marginBottom: 10 }}>
          <div style={{ position: "relative", flex: 1 }}>
            <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)", zIndex: 1 }} />
            <Input
              type="text"
              placeholder="Buscar praia..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              aria-label="Buscar praia"
              className="pl-11 h-12"
              style={{ borderRadius: "var(--radius-minimal)" }}
            />
            {query && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuery("")}
                aria-label="Limpar busca"
                style={{ position: "absolute", right: 4, top: "50%", transform: "translateY(-50%)" }}
              >
                ×
              </Button>
            )}
          </div>

          <DateFilterModal
            initialDate={selectedDay}
            onApply={day => setSelectedDay(day)}
            trigger={
              <Button aria-label="Filtrar por data" size="xl" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Data
              </Button>
            }
          />
        </div>
        <div style={{ fontSize: "var(--font-size-body)", color: "var(--text-secondary)" }}>
          Exibindo resultados para:{" "}
          <span style={{ color: "var(--text-primary)", fontWeight: "var(--font-weight-bold)" }}>
            {parseDateLabel(selectedDay)}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-sm)" }}>
        {listLoading && rawBeaches.length === 0
          ? BEACHES.map((_, i) => <HomeCardSkeleton key={i} />)
          : error && rawBeaches.length === 0
            ? (
              <ErrorState onRetry={() => setRetryCount(c => c + 1)} />
            )
            : filtered.length === 0
              ? <StateMessage icon={Search} description="Nenhuma praia encontrada." compact />
              : showGalleries
                ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-lg)" }}>
                    <Gallery title="Favoritas">
                      {favBeaches.length ? favBeaches.map(renderGalleryCard("favoritas")) : showFavoritesEmpty && favoritesEmpty}
                    </Gallery>
                    {recentBeaches.length > 0 && (
                      <Gallery title="Vistas recentemente">
                        {recentBeaches.map(renderGalleryCard("recentes"))}
                      </Gallery>
                    )}
                    <Gallery title="Todas as praias">
                      {filtered.map(renderCard)}
                    </Gallery>
                  </div>
                )
                : filtered.map(renderCard)
        }
      </div>

      <div style={{ marginTop: 48 }}>
        <div style={{ height: 1, background: "var(--border-primary)", marginBottom: "var(--spacing-md)" }} />
        <div style={{ display: "flex", gap: "var(--spacing-sm)", flexWrap: "wrap" }}>
          {Object.entries(CONDITIONS).map(([key, c]) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: "var(--spacing-xs)" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: c.color, flexShrink: 0 }} />
              <span style={{ fontSize: "var(--font-size-subtitle)", color: "var(--text-secondary)" }}>
                {c.label} — {COND_DESCS[key]}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
