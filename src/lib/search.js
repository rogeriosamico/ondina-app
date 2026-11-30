import { BEACHES_META } from "./constants";
import { regionName } from "./locations";

export const normalize = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Busca de praia: ignora acentos ("maracaipe" acha "Maracaípe"), acha pela cidade ("ubatuba")
// pelo país ("portugal") e pelo estado por extenso ("pernambuco"), e aceita a sigla exata do estado ("sc"). Recebe a query já normalizada.
export function matchesBeach(beachName, q) {
  const meta = BEACHES_META[beachName] ?? {};
  return (
    normalize(beachName).includes(q) ||
    normalize(meta.city ?? "").includes(q) ||
    normalize(meta.country ?? "").includes(q) ||
    normalize(regionName(meta.country, meta.state ?? "")).includes(q) ||
    normalize(meta.state ?? "") === q
  );
}
