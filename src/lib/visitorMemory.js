import { getFavorites, addFavorite } from "./favorites";

// O que o app lembra no navegador, com ou sem conta: praias vistas e favoritas
// pedidas antes do login. Ver docs/specs/login-intent.md.

const RECENT_KEY = "recent_beaches";
const VIEWS_KEY = "beach_views";
const INTENT_DISMISSED_KEY = "intent_dismissed";
const PENDING_KEY = "pending_favorites";

const RECENT_MAX = 5;
// Convite para favoritar só a partir da 2ª vez que a mesma praia é aberta: uma visita é pouco sinal.
export const FAVORITE_INVITE_MIN_VIEWS = 2;
const INTENT_SNOOZE_MS = 14 * 24 * 60 * 60 * 1000;

function readJson(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

// Registra uma visita à página da praia. Devolve quantas vezes ela já tinha sido vista antes.
export function recordBeachView(beach) {
  const views = readJson(VIEWS_KEY, {});
  const before = views[beach] ?? 0;
  views[beach] = before + 1;
  localStorage.setItem(VIEWS_KEY, JSON.stringify(views));

  const recent = readJson(RECENT_KEY, []).filter((b) => b !== beach);
  recent.unshift(beach);
  localStorage.setItem(RECENT_KEY, JSON.stringify(recent.slice(0, RECENT_MAX)));
  return before;
}

export function getBeachViews(beach) {
  return readJson(VIEWS_KEY, {})[beach] ?? 0;
}

export function getRecentBeaches() {
  const list = readJson(RECENT_KEY, []);
  return Array.isArray(list) ? list : [];
}

// Convite "favorita essa praia" dispensado: some por 14 dias para aquela praia.
export function isIntentDismissed(beach) {
  const ts = readJson(INTENT_DISMISSED_KEY, {})[beach];
  return Boolean(ts) && Date.now() - ts < INTENT_SNOOZE_MS;
}

export function dismissIntent(beach) {
  const map = readJson(INTENT_DISMISSED_KEY, {});
  map[beach] = Date.now();
  localStorage.setItem(INTENT_DISMISSED_KEY, JSON.stringify(map));
}

// Praias que o visitante pediu para favoritar: entram nas favoritas logo depois do login.
export function addPendingFavorites(beaches) {
  const current = readJson(PENDING_KEY, []);
  localStorage.setItem(PENDING_KEY, JSON.stringify([...new Set([...current, ...beaches])]));
}

export async function applyPendingFavorites(userId) {
  const pending = readJson(PENDING_KEY, []);
  if (!pending.length) return 0;
  const existing = new Set(await getFavorites(userId));
  let added = 0;
  for (const beach of pending) {
    if (existing.has(beach)) continue;
    await addFavorite(userId, beach);
    added++;
  }
  localStorage.removeItem(PENDING_KEY);
  return added;
}
