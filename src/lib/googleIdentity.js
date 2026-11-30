import { signInWithGoogle, signInWithGoogleIdToken } from "./auth";
import { getDisplayMode, isIosStandalone } from "./displayMode";

// Google Identity Services (GIS): login com Google sem sair da página.
// O Google devolve um ID token e o Supabase cria a sessão com ele (signInWithIdToken).
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const SCRIPT_SRC = "https://accounts.google.com/gsi/client";

let scriptPromise;
export function loadGis() {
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

// Carrega o GIS e configura o callback que troca o token do Google por uma sessão do Supabase.
// O nonce vai em hash para o Google e cru para o Supabase. Devolve false se o GIS não carregar.
// onResult({ error }) é chamado depois da tentativa de login.
export async function initGoogle({ onResult, useFedcm = true, useFedcmButton = false }) {
  if (!GOOGLE_CLIENT_ID) return false;
  try {
    await loadGis();
  } catch {
    return false; // bloqueador, offline
  }
  if (!window.google?.accounts?.id) return false;
  const nonce = crypto.randomUUID();
  window.google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    nonce: await sha256Hex(nonce),
    use_fedcm_for_prompt: useFedcm,
    // Botão oficial: no Chrome (inclusive Android) abre a folha nativa do Google em vez de popup.
    use_fedcm_for_button: useFedcmButton,
    itp_support: true,
    context: "signin",
    callback: async ({ credential }) => {
      const { error } = await signInWithGoogleIdToken(credential, nonce);
      onResult?.({ error });
    },
  });
  return true;
}

// Mostra o balão "Continuar como …" do Google. Resolve true se ele apareceu, false se o
// Google decidiu não mostrar (pessoa fechou antes, sem conta Google no navegador etc.).
// Sem FedCM para conseguir ler esse resultado: o Safari não tem FedCM de qualquer forma.
export function promptGoogle() {
  return new Promise((resolve) => {
    let settled = false;
    const done = (shown) => { if (!settled) { settled = true; resolve(shown); } };
    window.google.accounts.id.prompt((n) => {
      if (n.isDisplayed?.()) done(true);
      else if (n.isNotDisplayed?.() || n.isSkippedMoment?.()) done(false);
    });
    // Se o Google não avisar nada, fecha o balão (pode aparecer atrasado) e segue pelo redirect.
    setTimeout(() => {
      if (settled) return;
      window.google.accounts.id.cancel();
      done(false);
    }, 4000);
  });
}

// Botão "Entrar com Google".
// - No navegador: redirect para o Google, como sempre.
// - No app instalado no iPhone: o redirect abre o Google numa janela do Safari por cima do
//   app, e a volta pode gravar a sessão no Safari em vez do app. Por isso tenta primeiro o
//   balão do Google, que roda dentro da página; se ele não aparecer, cai no redirect.
// onResult({ error }) só é chamado no caminho do balão.
export async function signInWithGoogleSmart({ posthog, onResult } = {}) {
  const displayMode = getDisplayMode();

  if (isIosStandalone()) {
    const ready = await initGoogle({
      useFedcm: false,
      onResult: ({ error }) => {
        posthog?.capture("google_inapp_login", { success: !error, display_mode: displayMode });
        onResult?.({ error });
      },
    });
    if (ready && (await promptGoogle())) {
      posthog?.capture("google_inapp_prompt_shown", { display_mode: displayMode });
      return { error: null };
    }
    posthog?.capture("google_inapp_prompt_unavailable", { gis_loaded: ready, display_mode: displayMode });
  }

  posthog?.capture("oauth_redirect_start", { provider: "google", display_mode: displayMode });
  return signInWithGoogle();
}
