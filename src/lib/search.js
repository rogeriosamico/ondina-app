import { BEACHES_META } from "./constants";

export const normalize = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Busca de praia: ignora acentos ("maracaipe" acha "Maracaípe") e aceita a sigla do estado ("sc").
// Recebe a query já normalizada.
export function matchesBeach(beachName, q) {
  return normalize(beachName).includes(q) || normalize(BEACHES_META[beachName]?.state ?? "") === q;
}
