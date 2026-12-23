import { supabase } from "./supabase";
import { isInternalDevice, markInternal } from "./internalUsers";
import { isRecordingAllowed, setRecordingAllowed } from "./recording";

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:3000";
const TIMEOUT_MS = 30000;

// Marca lida uma vez na abertura seguinte do app (toast de confirmação e sem One Tap).
const DELETED_KEY = "ondina:accountDeleted";

// A conta já não existe? Cobre a resposta que se perdeu no caminho: a exclusão deu certo,
// a pessoa viu um erro, tentou de novo e o token dela passou a ser recusado.
async function isAlreadyDeleted(token) {
  const { error } = await supabase.auth.getUser(token);
  return error?.code === "user_not_found";
}

// Exclui a conta da pessoa logada (DELETE /account no ondina-api). Lança erro se não der.
export async function deleteAccount() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error("not authenticated");
  const token = session.access_token;

  const res = await fetch(`${API_BASE}/account`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (res.ok) return;
  if (res.status === 401 && (await isAlreadyDeleted(token))) return;
  throw new Error("Erro na API");
}

// Depois da exclusão: limpa o aparelho e recomeça o app na home, sem conta.
// Recarrega em vez de usar signOut() + navigate(): com a sessão encerrada em /perfil, o
// PrivateRoute mandaria a pessoa para o login.
export function leaveDeletedAccount(posthog) {
  const internal = isInternalDevice();
  const recording = isRecordingAllowed();
  // Desliga os eventos do id antigo antes de qualquer outro evento, senão a pessoa
  // recém-apagada volta a existir no PostHog.
  posthog?.reset();
  localStorage.clear();
  sessionStorage.clear();
  if (!recording) setRecordingAllowed(false, posthog); // quem desligou a gravação continua sem
  if (internal) markInternal(posthog); // o aparelho do time continua fora das análises
  posthog?.capture("account_deleted");
  sessionStorage.setItem(DELETED_KEY, "1");
  window.location.replace("/");
}

// Lida uma vez, ao carregar o módulo: vale para esta abertura do app inteira.
export const justDeletedAccount = sessionStorage.getItem(DELETED_KEY) === "1";
sessionStorage.removeItem(DELETED_KEY);
