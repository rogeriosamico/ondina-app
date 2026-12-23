/* eslint-disable react-refresh/only-export-components -- registro de rotas, não um componente */
import { lazy } from "react";
import { loadChunk } from "@/lib/loadChunk";

// Página carregada sob demanda. Diferente do React.lazy puro: se o código já chegou (pelo
// preloadRoute do main.jsx ou pelo prefetch), renderiza direto, sem suspender. Sem isso o
// React mostraria o fallback vazio por um instante e apagaria a capa "Carregando…" do
// pré-render antes da página aparecer.
function lazyPage(load) {
  let Loaded = null;
  const preload = () => loadChunk(load).then((m) => { Loaded = m.default; return m; });
  const Lazy = lazy(preload);
  function Page(props) {
    return Loaded ? <Loaded {...props} /> : <Lazy {...props} />;
  }
  Page.preload = () => preload().catch(() => {}); // se falhar, o lazy tenta de novo ao abrir
  // Download em segundo plano: se falhar, fica quieto (sem recarregar a página que a pessoa
  // está vendo); quando ela abrir a página, o caminho normal tenta de novo.
  Page.prefetch = () => load().then((m) => { Loaded = m.default; }).catch(() => {});
  return Page;
}

export const BeachPage = lazyPage(() => import("@/pages/BeachPage"));
export const HubPage = lazyPage(() => import("@/pages/HubPage"));
export const DesignSystem = lazyPage(() => import("@/pages/DesignSystem"));
export const LoginPage = lazyPage(() => import("@/pages/LoginPage"));
export const RegisterPage = lazyPage(() => import("@/pages/RegisterPage"));
export const ForgotPasswordPage = lazyPage(() => import("@/pages/ForgotPasswordPage"));
export const ResetPasswordPage = lazyPage(() => import("@/pages/ResetPasswordPage"));
export const FavoritesPage = lazyPage(() => import("@/pages/FavoritesPage"));
export const AlertsPage = lazyPage(() => import("@/pages/AlertsPage"));
export const HowItWorksPage = lazyPage(() => import("@/pages/HowItWorksPage"));
export const OnboardingPage = lazyPage(() => import("@/pages/OnboardingPage"));
export const ProfilePage = lazyPage(() => import("@/pages/ProfilePage"));
export const TidePage = lazyPage(() => import("@/pages/TidePage"));
export const AboutPage = lazyPage(() => import("@/pages/AboutPage"));
export const PrivacyPage = lazyPage(() => import("@/pages/PrivacyPage"));

// Prefixo da rota (App.jsx) → página. A Home e o 404 já vêm no pacote inicial.
const ROUTES = [
  ["/praia/", BeachPage],
  ["/surf/", HubPage],
  ["/mare/", TidePage],
  ["/sobre", AboutPage],
  ["/privacidade", PrivacyPage],
  ["/design-system", DesignSystem],
  ["/como-funciona", HowItWorksPage],
  ["/login", LoginPage],
  ["/register", RegisterPage],
  ["/forgot-password", ForgotPasswordPage],
  ["/reset-password", ResetPasswordPage],
  ["/favoritos", FavoritesPage],
  ["/alertas", AlertsPage],
  ["/bem-vindo", OnboardingPage],
  ["/perfil", ProfilePage],
];

// Baixa a página da URL de entrada antes de montar o React. Nunca rejeita.
export function preloadRoute(pathname) {
  const match = ROUTES.find(([prefix]) => pathname.startsWith(prefix));
  return match ? match[1].preload() : Promise.resolve();
}

// Depois que a primeira tela aparece, baixa a página da praia em segundo plano:
// é o próximo passo de quase todo mundo que entra pela Home.
export function prefetchLikelyPages() {
  const run = () => BeachPage.prefetch();
  if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 2000);
}
