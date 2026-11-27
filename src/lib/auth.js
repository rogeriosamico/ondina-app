import { supabase } from "./supabase";

// Marca que um login foi pedido neste navegador. Serve para separar um login
// de verdade (inclusive a volta do Google OAuth) de uma sessão restaurada no reload.
const AUTH_PENDING_KEY = "authPending";
const AUTH_PENDING_TTL = 24 * 60 * 60 * 1000; // cobre a confirmação de cadastro por e-mail

function markAuthPending() {
  localStorage.setItem(AUTH_PENDING_KEY, String(Date.now()));
}

function clearAuthPending() {
  localStorage.removeItem(AUTH_PENDING_KEY);
}

// true se havia um login pedido e ainda válido. Consome a marca.
export function consumeAuthPending() {
  const ts = Number(localStorage.getItem(AUTH_PENDING_KEY));
  clearAuthPending();
  return Boolean(ts) && Date.now() - ts < AUTH_PENDING_TTL;
}

export async function signUp(email, password) {
  markAuthPending();
  const result = await supabase.auth.signUp({ email, password });
  if (result.error) clearAuthPending();
  return result;
}

export async function signIn(email, password) {
  markAuthPending();
  const result = await supabase.auth.signInWithPassword({ email, password });
  if (result.error) clearAuthPending();
  return result;
}

const APP_URL = import.meta.env.VITE_APP_URL || window.location.origin;

export async function signInWithGoogle() {
  markAuthPending();
  const result = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: APP_URL },
  });
  if (result.error) clearAuthPending();
  return result;
}

// Google One Tap: o Google devolve um ID token e o Supabase cria a sessão com ele.
// nonce é o valor cru; o Google recebeu o hash SHA-256 dele.
export async function signInWithGoogleIdToken(token, nonce) {
  markAuthPending();
  const result = await supabase.auth.signInWithIdToken({ provider: "google", token, nonce });
  if (result.error) clearAuthPending();
  return result;
}

export async function signOut() {
  return supabase.auth.signOut();
}

export async function resetPassword(email) {
  return supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${APP_URL}/reset-password`,
  });
}

export async function updatePassword(newPassword) {
  return supabase.auth.updateUser({ password: newPassword });
}
