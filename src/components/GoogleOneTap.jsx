import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePostHog } from "@posthog/react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { justDeletedAccount } from "@/lib/account";
import { GOOGLE_CLIENT_ID, initGoogle } from "@/lib/googleIdentity";

// Onde o balão não aparece: telas de login/senha e o onboarding.
const HIDDEN_ON = ["/login", "/register", "/forgot-password", "/reset-password", "/bem-vindo"];

// Google One Tap: balão discreto "Continuar como …" para visitante. Não bloqueia a tela;
// se a pessoa fechar, o próprio Google espaça as próximas aparições.
export default function GoogleOneTap() {
  const { user, loading } = useAuth();
  const posthog = usePostHog();
  const { pathname } = useLocation();
  // Quem acabou de excluir a conta não recebe, na mesma abertura, um convite para criar outra.
  const hidden = justDeletedAccount || HIDDEN_ON.includes(pathname);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || loading || user || hidden) return;
    let cancelled = false;

    (async () => {
      const ready = await initGoogle({
        onResult: ({ error }) => {
          posthog?.capture("one_tap_login", { success: !error, path: pathname });
          if (error) toast.error("Não deu pra entrar com Google. Tenta pelo menu.");
        },
      });
      // Sem o script do Google (bloqueador, offline): segue sem o balão.
      if (!ready || cancelled) return;
      window.google.accounts.id.prompt();
      posthog?.capture("one_tap_prompted", { path: pathname });
    })();

    return () => {
      cancelled = true;
      window.google?.accounts?.id?.cancel();
    };
  }, [user, loading, hidden]);

  return null;
}
