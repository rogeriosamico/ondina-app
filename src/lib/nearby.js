// Links do fim da página da praia: praias perto e as páginas de cidade e estado.
// Usado pelo app (BeachLinks) e pelo pré-render. Sem imports com "@/".
import { BEACHES_META } from "./constants.js";
import { haversineKm } from "./geo.js";
import { HUBS } from "./hubs.js";

const MAX_NEARBY = 3;

// Em linha reta, só no mesmo país.
export function nearbyBeaches(beach) {
  const from = BEACHES_META[beach];
  if (!from) return [];
  return Object.entries(BEACHES_META)
    .filter(([name, meta]) => name !== beach && meta.country === from.country)
    .map(([name, meta]) => ({ name, meta, km: haversineKm(from.lat, from.lng, meta.lat, meta.lng) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, MAX_NEARBY);
}

// Cidade primeiro, depois estado. Só os que têm página.
export const hubsOfBeach = (beach) =>
  HUBS.filter((h) => h.beaches.includes(beach)).sort((a, b) => Boolean(b.parent) - Boolean(a.parent));

export const hubLinkLabel = (hub) => `Ver todas as praias ${hub.of}`;
