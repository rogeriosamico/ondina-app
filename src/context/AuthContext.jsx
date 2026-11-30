import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { usePostHog } from "@posthog/react";
import { supabase } from "@/lib/supabase";
import { consumeManualSignOut, LAST_USER_KEY } from "@/lib/auth";
import { getDisplayMode } from "@/lib/displayMode";

const AuthContext = createContext(null);

function rememberUser(userId) {
  if (localStorage.getItem(LAST_USER_KEY) === userId) return;
  localStorage.setItem(LAST_USER_KEY, userId);
  // Primeira vez com sessão neste aparelho: pede ao navegador para não apagar os dados
  // do site quando faltar espaço (o iOS concede para apps instalados na tela de início).
  navigator.storage?.persist?.().catch(() => {});
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState("login");

  const posthog = usePostHog();

  useEffect(() => {
    const displayMode = getDisplayMode();

    supabase.auth.getSession()
      .then(({ data: { session } }) => {
        setUser(session?.user ?? null);
        posthog?.capture("app_opened", { display_mode: displayMode, has_session: Boolean(session) });
        // Havia alguém logado neste aparelho e a sessão não voltou: perdeu o login sem clicar em Sair.
        if (!session && localStorage.getItem(LAST_USER_KEY)) {
          posthog?.capture("auth_session_lost", { when: "boot", display_mode: displayMode });
          localStorage.removeItem(LAST_USER_KEY);
        }
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        rememberUser(session.user.id);
      }
      if (event === "TOKEN_REFRESHED") {
        posthog?.capture("auth_token_refreshed", { display_mode: displayMode });
      }
      if (event === "SIGNED_OUT") {
        if (!consumeManualSignOut() && localStorage.getItem(LAST_USER_KEY)) {
          posthog?.capture("auth_session_lost", { when: "runtime", display_mode: displayMode });
        }
        localStorage.removeItem(LAST_USER_KEY);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const openAuthModal = useCallback((view = "login") => {
    setAuthModalView(view);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isAuthModalOpen, authModalView, openAuthModal, closeAuthModal }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
