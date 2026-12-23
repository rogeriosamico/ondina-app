import { Suspense, useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { usePostHog } from "@posthog/react";
import { AuthProvider } from "@/context/AuthContext";
import { useAuth } from "@/context/AuthContext";
import { ProfileProvider, useProfile } from "@/context/ProfileContext";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import PrivateRoute from "@/components/PrivateRoute";
import AuthModal from "@/components/AuthModal";
import HomeScreen from "@/pages/HomeScreen";
import NotFound from "@/pages/NotFound";
import PageLoading from "@/components/PageLoading";
import { needsOnboarding } from "@/lib/profile";
import { consumeAuthPending } from "@/lib/auth";
import { justDeletedAccount } from "@/lib/account";
import { applyPendingFavorites } from "@/lib/visitorMemory";
import { FAVORITES_CHANGED } from "@/hooks/useFavorites";
import GoogleOneTap from "@/components/GoogleOneTap";
import { applyPendingAlerts, ALERTS_CHANGED } from "@/lib/alerts";
import { isInternalUser, isInternalDevice, markInternal } from "@/lib/internalUsers";
// Só a Home vem no pacote inicial; as outras páginas (e o que só elas usam, como o gráfico
// de maré) baixam quando a rota abre. Ver src/lib/routeChunks.jsx.
import {
  BeachPage, HubPage, DesignSystem, LoginPage, RegisterPage, ForgotPasswordPage, ResetPasswordPage,
  FavoritesPage, AlertsPage, HowItWorksPage, OnboardingPage, ProfilePage, TidePage, AboutPage, PrivacyPage,
} from "@/lib/routeChunks";

const AUTH_PAGES = ["/login", "/register"];

function AuthRedirectHandler() {
  const { user, loading } = useAuth();
  const { profile, status: profileStatus } = useProfile();
  const posthog = usePostHog();
  const navigate = useNavigate();
  const location = useLocation();
  const prevUserRef = useRef(null);
  // Login de verdade aguardando o perfil carregar para decidir o destino (onboarding ou não).
  const [pendingLogin, setPendingLogin] = useState(false);

  // Aparelho do time: marca o uso como interno desde a abertura, mesmo sem login.
  useEffect(() => {
    if (posthog && isInternalDevice()) markInternal(posthog);
  }, [posthog]);

  // id: no StrictMode o efeito roda duas vezes, mas o aviso é um só.
  useEffect(() => {
    if (justDeletedAccount) toast.success("Conta excluída. Seus dados foram apagados.", { id: "account-deleted" });
  }, []);

  useEffect(() => {
    if (loading) return;
    if (user && !prevUserRef.current) {
      posthog?.identify(user.id);
      if (isInternalUser(user.id)) markInternal(posthog);
      // Praias que o visitante pediu para favoritar entram nas favoritas logo depois do login.
      applyPendingFavorites(user.id)
        .then((added) => {
          if (!added) return;
          window.dispatchEvent(new Event(FAVORITES_CHANGED));
          posthog?.capture("pending_favorites_saved", { count: added });
        })
        .catch(() => {});
      // Alerta pedido antes do login ("Me avisa quando der Bom"): liga agora.
      applyPendingAlerts(user)
        .then((beaches) => {
          if (!beaches.length) return;
          window.dispatchEvent(new Event(ALERTS_CHANGED));
          posthog?.capture("pending_alerts_saved", { count: beaches.length, beaches });
          toast.success(beaches.length === 1
            ? `Alerta ligado em ${beaches[0]}. A gente te avisa quando der Bom.`
            : `Alertas ligados em ${beaches.length} praias.`);
        })
        .catch(() => toast.error("Não deu pra ligar o alerta. Tenta de novo na página da praia."));
      // Sessão restaurada no reload não conta como login: só quando o login foi pedido aqui.
      if (consumeAuthPending()) {
        toast.success("Login realizado");
        setPendingLogin(true);
      }
    }
    if (!user && prevUserRef.current) {
      posthog?.reset();
      // O reset cria uma pessoa anônima nova: no aparelho do time, ela também é interna.
      if (isInternalDevice()) markInternal(posthog);
    }
    prevUserRef.current = user;
  }, [user, loading]);

  useEffect(() => {
    if (!pendingLogin || !user) return;
    if (profileStatus !== "ready" && profileStatus !== "error") return;
    setPendingLogin(false);

    const stored = localStorage.getItem("authFrom");
    if (stored) localStorage.removeItem("authFrom");
    const onAuthPage = AUTH_PAGES.includes(location.pathname);
    const from = location.state?.from;
    const dest = stored
      || (onAuthPage
        ? (from ? `${from.pathname}${from.search ?? ""}` : "/")
        : `${location.pathname}${location.search}`);

    // Primeiro login: onboarding. Se o perfil não carregou (ex.: tabela fora do ar), não prende ninguém.
    if (profileStatus === "ready" && needsOnboarding(profile)) {
      navigate("/bem-vindo", { replace: true, state: { dest } });
    } else if (stored || onAuthPage) {
      navigate(dest, { replace: true });
    }
  }, [pendingLogin, user, profileStatus, profile]);

  return null;
}

function HubRoute() {
  const { pathname } = useLocation();
  return <HubPage key={pathname} />;
}

// key: ir de uma praia para outra ("Praias perto") começa a página do zero.
function BeachRoute() {
  const { pathname } = useLocation();
  return <BeachPage key={pathname} />;
}

function TideRoute() {
  const { pathname } = useLocation();
  return <TidePage key={pathname} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProfileProvider>
        <main style={{ minHeight: "100vh", background: "var(--surface-primary)" }}>
          <Toaster />
          <AuthModal />
          <AuthRedirectHandler />
          <GoogleOneTap />
          {/* Navegação dentro do app usa transição (react-router v7): a tela atual fica até a
              próxima baixar. A capa só aparece se não houver o que manter na tela. */}
          <Suspense fallback={<PageLoading />}>
          <Routes>
            {/* Rotas públicas */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />

            {/* Rotas públicas */}
            <Route path="/" element={<HomeScreen />} />
            <Route path="/praia/:slug" element={<BeachRoute />} />
            {/* key: trocar de estado ou cidade começa a página do zero */}
            <Route path="/surf/:estado" element={<HubRoute />} />
            <Route path="/surf/:estado/:cidade" element={<HubRoute />} />
            <Route path="/mare/:cidade" element={<TideRoute />} />
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="/privacidade" element={<PrivacyPage />} />
            <Route path="/design-system" element={<DesignSystem />} />
            {/* Escondida: sem link no app, só por URL direta */}
            <Route path="/como-funciona" element={<HowItWorksPage />} />

            {/* Rotas protegidas */}
            <Route path="/favoritos" element={<PrivateRoute><FavoritesPage /></PrivateRoute>} />
            <Route path="/alertas" element={<PrivateRoute><AlertsPage /></PrivateRoute>} />
            <Route path="/bem-vindo" element={<PrivateRoute><OnboardingPage /></PrivateRoute>} />
            <Route path="/perfil" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />

            {/* Qualquer outra URL: 404 (a Vercel devolve dist/404.html com status 404) */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>
        </ProfileProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
