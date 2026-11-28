import { useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { usePostHog } from "@posthog/react";
import { AuthProvider } from "@/context/AuthContext";
import { useAuth } from "@/context/AuthContext";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import PrivateRoute from "@/components/PrivateRoute";
import AuthModal from "@/components/AuthModal";
import HomeScreen from "@/pages/HomeScreen";
import BeachPage from "@/pages/BeachPage";
import DesignSystem from "@/pages/DesignSystem";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/ResetPasswordPage";
import FavoritesPage from "@/pages/FavoritesPage";
import AlertsPage from "@/pages/AlertsPage";
import HowItWorksPage from "@/pages/HowItWorksPage";
import { consumeAuthPending } from "@/lib/auth";
import { applyPendingFavorites } from "@/lib/visitorMemory";
import { FAVORITES_CHANGED } from "@/hooks/useFavorites";
import GoogleOneTap from "@/components/GoogleOneTap";
import { applyPendingAlerts, ALERTS_CHANGED } from "@/lib/alerts";

function AuthRedirectHandler() {
  const { user, loading } = useAuth();
  const posthog = usePostHog();
  const navigate = useNavigate();
  const prevUserRef = useRef(null);

  useEffect(() => {
    if (loading) return;
    if (user && !prevUserRef.current) {
      posthog?.identify(user.id);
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
            ? `Alerta ligado em ${beaches[0]}. Te aviso quando der Bom.`
            : `Alertas ligados em ${beaches.length} praias.`);
        })
        .catch(() => toast.error("Não deu pra ligar o alerta. Tenta de novo na página da praia."));
      // Sessão restaurada no reload não conta como login: só quando o login foi pedido aqui.
      if (consumeAuthPending()) {
        toast.success("Login realizado");
        const stored = localStorage.getItem('authFrom');
        if (stored) {
          localStorage.removeItem('authFrom');
          navigate(stored, { replace: true });
        }
      }
    }
    if (!user && prevUserRef.current) posthog?.reset();
    prevUserRef.current = user;
  }, [user, loading]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <main style={{ minHeight: "100vh", background: "var(--surface-primary)" }}>
          <Toaster />
          <AuthModal />
          <AuthRedirectHandler />
          <GoogleOneTap />
          <Routes>
            {/* Rotas públicas */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />

            {/* Rotas públicas */}
            <Route path="/" element={<HomeScreen />} />
            <Route path="/praia/:slug" element={<BeachPage />} />
            <Route path="/design-system" element={<DesignSystem />} />
            {/* Escondida: sem link no app, só por URL direta */}
            <Route path="/como-funciona" element={<HowItWorksPage />} />
            <Route path="*" element={<HomeScreen />} />

            {/* Rotas protegidas */}
            <Route path="/favoritos" element={<PrivateRoute><FavoritesPage /></PrivateRoute>} />
            <Route path="/alertas" element={<PrivateRoute><AlertsPage /></PrivateRoute>} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  );
}
