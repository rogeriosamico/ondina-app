import { BEACHES_META } from "./constants.js";

// Filtro de local da Home: país → região (estado, distrito, província…) → cidade, um de cada.
// Tudo sai do BEACHES_META: praia num país novo aparece no filtro sem mexer aqui.
// O filtro é { country, region, city }; region é o valor cru de `state` ("PE"), null = todos.

// Nome da divisão abaixo do país. País sem entrada cai em "Região".
const REGION_LABELS = {
  Brasil: "Estado",
  Portugal: "Distrito",
  Holanda: "Província",
};
export const regionLabel = (country) => REGION_LABELS[country] ?? "Região";

// Nome por extenso da região. Os dados guardam a sigla no Brasil ("PE"); fora dele já vem por extenso.
const REGION_NAMES = {
  Brasil: {
    AC: "Acre", AL: "Alagoas", AP: "Amapá", AM: "Amazonas", BA: "Bahia", CE: "Ceará",
    DF: "Distrito Federal", ES: "Espírito Santo", GO: "Goiás", MA: "Maranhão", MT: "Mato Grosso",
    MS: "Mato Grosso do Sul", MG: "Minas Gerais", PA: "Pará", PB: "Paraíba", PR: "Paraná",
    PE: "Pernambuco", PI: "Piauí", RJ: "Rio de Janeiro", RN: "Rio Grande do Norte",
    RS: "Rio Grande do Sul", RO: "Rondônia", RR: "Roraima", SC: "Santa Catarina", SP: "São Paulo",
    SE: "Sergipe", TO: "Tocantins",
  },
  Holanda: { "Zuid-Holland": "Holanda do Sul" },
};
export const regionName = (country, region) => REGION_NAMES[country]?.[region] ?? region;

export const EMPTY_FILTERS = { country: null, region: null, city: null };
export const DEFAULT_COUNTRY = "Brasil";

export const hasLocationFilter = (f) => Boolean(f.country);

const byName = (a, b) => a.name.localeCompare(b.name, "pt-BR");

// [{ name, count, regions: [{ code, name, count, cities: [{ name, count }] }] }]
export function getLocationTree() {
  const countries = new Map();
  for (const { country, state: code, city } of Object.values(BEACHES_META)) {
    if (!country) continue;
    if (!countries.has(country)) countries.set(country, { name: country, count: 0, regions: new Map() });
    const c = countries.get(country);
    c.count++;
    if (!code) continue;
    if (!c.regions.has(code)) c.regions.set(code, { code, name: regionName(country, code), count: 0, cities: new Map() });
    const r = c.regions.get(code);
    r.count++;
    if (!city) continue;
    if (!r.cities.has(city)) r.cities.set(city, { name: city, count: 0 });
    r.cities.get(city).count++;
  }
  return [...countries.values()]
    .map(c => ({
      ...c,
      regions: [...c.regions.values()]
        .map(r => ({ ...r, cities: [...r.cities.values()].sort(byName) }))
        .sort(byName),
    }))
    .sort(byName);
}

export function matchesLocation(beachName, f) {
  if (!f.country) return true;
  const meta = BEACHES_META[beachName];
  if (!meta || meta.country !== f.country) return false;
  if (f.region && meta.state !== f.region) return false;
  if (f.city && meta.city !== f.city) return false;
  return true;
}

// Texto do chip da Home: o caminho escolhido, sem o país quando já tem estado ("Pernambuco › Ipojuca").
export function locationFilterLabel(f) {
  if (!f.country) return "";
  if (!f.region) return f.country;
  const region = regionName(f.country, f.region);
  return f.city ? `${region} › ${f.city}` : region;
}

// Lê o que ficou salvo na sessão; descarta o que não existe mais ou não pertence ao nível de cima.
export function sanitizeFilters(raw) {
  if (!raw || typeof raw !== "object") return EMPTY_FILTERS;
  const country = getLocationTree().find(c => c.name === raw.country);
  if (!country) return EMPTY_FILTERS;
  const region = country.regions.find(r => r.code === raw.region);
  if (!region) return { ...EMPTY_FILTERS, country: country.name };
  const city = region.cities.find(x => x.name === raw.city);
  return { country: country.name, region: region.code, city: city ? city.name : null };
}
