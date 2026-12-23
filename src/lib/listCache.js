// Cache local da lista de praias (/forecast-all) por data.
// Guarda só nome e veredito de cada praia (~5 KB por dia). A versão anterior guardava a
// resposta inteira (~860 KB por dia), estourava a cota do localStorage em poucos dias e
// parava de salvar sem avisar.
import { BEACHES_META } from "@/lib/constants";

const PREFIX = "ondina|forecast-all|";
const CACHE_KEY = (date) => `${PREFIX}v2|${date}`;
const TTL_MS = 6 * 60 * 60 * 1000;          // lista completa
const PARTIAL_TTL_MS = 10 * 60 * 1000;      // faltou alguma praia: tenta de novo logo
const STALE_MAX_MS = 24 * 60 * 60 * 1000;   // vencida, mas ainda serve para mostrar na hora

function read(date) {
  try {
    const raw = localStorage.getItem(CACHE_KEY(date));
    if (!raw) return null;
    const entry = JSON.parse(raw);
    // A lista pode ter sido salva antes de uma praia sair do catálogo.
    return { ...entry, data: entry.data.filter(({ beach }) => BEACHES_META[beach]) };
  } catch {
    return null;
  }
}

// Lista ainda válida para a data, ou null. Quem recebe null busca na rede.
export function getCachedList(date) {
  const entry = read(date);
  return entry && Date.now() < entry.expiresAt ? entry.data : null;
}

// Lista da data mesmo vencida (até 24h depois de salva), para pôr os cards na tela na hora
// enquanto a versão nova chega. Quem usa isso tem que buscar na rede de qualquer jeito.
export function getStaleList(date) {
  const entry = read(date);
  return entry && Date.now() < entry.savedAt + STALE_MAX_MS ? entry.data : null;
}

// Apaga listas de dias que já passaram e as do formato antigo (resposta inteira).
function prune(today) {
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (!key?.startsWith(PREFIX)) continue;
    const date = key.slice(key.lastIndexOf("|") + 1);
    if (!key.startsWith(`${PREFIX}v2|`) || date < today) localStorage.removeItem(key);
  }
}

export function saveCachedList(date, beaches, { complete = true } = {}) {
  try {
    prune(new Date().toLocaleDateString("sv-SE")); // AAAA-MM-DD no fuso do aparelho
    const now = Date.now();
    const data = beaches.map(({ beach, cond }) => ({ beach, cond }));
    localStorage.setItem(
      CACHE_KEY(date),
      JSON.stringify({ data, savedAt: now, expiresAt: now + (complete ? TTL_MS : PARTIAL_TTL_MS) })
    );
  } catch {}
}
