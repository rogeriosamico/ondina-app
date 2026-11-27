import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePostHog } from "@posthog/react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { signInWithGoogleIdToken } from "@/lib/auth";

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const SCRIPT_SRC = "https://accounts.google.com/gsi/client";
// Onde o balão não aparece: telas de login/senha e o onboarding.
const HIDDEN_ON = ["/login", "/register", "/forgot-password", "/reset-password", "/bem-vindo"];

let scriptPromise;
function loadScript() {
  scriptPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = resolve;
    s.onerror = () => { scriptPromise = null; reject(new Error("gsi")); };
    document.head.appendChild(s);
  });
  return scriptPromise;
}

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Google One Tap: balão discreto "Continuar como …" para visitante. Não bloqueia a tela;
// se a pessoa fechar, o próprio Google espaça as próximas aparições.
export default function GoogleOneTap() {
  const { user, loading } = useAuth();
  const posthog = usePostHog();
  const { pathname } = useLocation();
  const hidden = HIDDEN_ON.includes(pathname);

  useEffect(() => {
    if (!CLIENT_ID || loading || user || hidden) return;
    let cancelled = false;

    (async () => {
      try {
        await loadScript();
        if (cancelled || !window.google?.accounts?.id) return;
        const nonce = crypto.randomUUID();
        window.google.accounts.id.initialize({
          client_id: CLIENT_ID,
          nonce: await sha256Hex(nonce),
          use_fedcm_for_prompt: true,
          itp_support: true,
          context: "signin",
          callback: async ({ credential }) => {
            const { error } = await signInWithGoogleIdToken(credential, nonce);
            posthog?.capture("one_tap_login", { success: !error, path: pathname });
            if (error) toast.error("Não deu pra entrar com Google. Tenta pelo menu.");
          },
        });
        if (cancelled) return;
        window.google.accounts.id.prompt();
        posthog?.capture("one_tap_prompted", { path: pathname });
      } catch {
        // Sem o script do Google (bloqueador, offline): segue sem o balão.
      }
    })();

    return () => {
      cancelled = true;
      window.google?.accounts?.id?.cancel();
    };
  }, [user, loading, hidden]);

  return null;
}
