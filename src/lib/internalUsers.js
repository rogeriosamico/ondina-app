// Uso do time fora das análises.
// Quem entra com uma destas contas (id do Supabase) marca o aparelho como interno. Daí em diante,
// logado ou não, o PostHog recebe `$internal_or_test_user`, a propriedade que define a coorte
// "Internal / Test users" usada pelo filtro de contas de teste.
const INTERNAL_USER_IDS = new Set([
  "5b69805a-1b24-45d2-9890-0b356f10949d",
  "ea7d329b-6df2-43a6-9876-88a0886336f7",
]);

const DEVICE_KEY = "ondina_internal_device";

export function isInternalUser(userId) {
  return INTERNAL_USER_IDS.has(userId);
}

export function isInternalDevice() {
  try {
    return localStorage.getItem(DEVICE_KEY) === "1";
  } catch {
    return false;
  }
}

// Marca a pessoa atual (logada ou anônima) e todos os eventos deste aparelho.
export function markInternal(posthog) {
  try {
    localStorage.setItem(DEVICE_KEY, "1");
  } catch {
    // Sem localStorage, marca só a pessoa atual.
  }
  posthog?.setPersonProperties({ $internal_or_test_user: true });
  posthog?.register({ internal_user: true });
}
