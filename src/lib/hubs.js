// Páginas de estado e cidade (/surf/{estado} e /surf/{estado}/{cidade}).
// Usado pelo app (HubPage) e pelo pré-render, para os dois saírem iguais.
// Sem imports com "@/": o script do build roda no Node puro.
import { BEACHES_META } from "./constants.js";
import { regionName } from "./locations.js";
import { SITE_URL } from "./seo.js";

// Com uma praia só, a página fica fina demais.
const MIN_BEACHES = 2;

const slugify = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Artigo de cada estado: "na Bahia", "do Ceará", "em São Paulo". Sem entrada = sem artigo.
const STATE_ARTICLE = { BA: "a", PB: "a", CE: "o", ES: "o", PR: "o", RJ: "o", RN: "o", RS: "o" };
const inState = (code, name) => `${{ a: "na", o: "no" }[STATE_ARTICLE[code]] ?? "em"} ${name}`;
const ofState = (code, name) => `${{ a: "da", o: "do" }[STATE_ARTICLE[code]] ?? "de"} ${name}`;

// Cidades que pedem outra forma. "cidade do Rio" evita o mesmo título da página do estado.
const CITY_PHRASES = {
  "Rio de Janeiro": ["na cidade do Rio de Janeiro", "da cidade do Rio de Janeiro"],
  "Cabo de Santo Agostinho": ["no Cabo de Santo Agostinho", "do Cabo de Santo Agostinho"],
  "Guarujá": ["no Guarujá", "do Guarujá"],
};

function buildHubs() {
  const states = new Map();
  for (const [beach, { country, state: code, city }] of Object.entries(BEACHES_META)) {
    if (country !== "Brasil") continue;
    if (!states.has(code)) states.set(code, { beaches: [], cities: new Map() });
    const s = states.get(code);
    s.beaches.push(beach);
    if (!s.cities.has(city)) s.cities.set(city, []);
    s.cities.get(city).push(beach);
  }

  const hubs = [];
  for (const [code, { beaches, cities }] of states) {
    if (beaches.length < MIN_BEACHES) continue;
    const name = regionName("Brasil", code);
    const state = {
      path: `/surf/${slugify(name)}`, name, beaches, parent: null,
      in: inState(code, name), of: ofState(code, name),
    };
    state.cities = [...cities]
      .filter(([, list]) => list.length >= MIN_BEACHES)
      .sort(([a], [b]) => a.localeCompare(b, "pt-BR"))
      .map(([city, list]) => {
        const [inCity, ofCity] = CITY_PHRASES[city] ?? [`em ${city}`, `de ${city}`];
        return { path: `${state.path}/${slugify(city)}`, name: city, beaches: list, parent: state, cities: [], in: inCity, of: ofCity };
      });
    hubs.push(state, ...state.cities);
  }
  return hubs;
}

export const HUBS = buildHubs();
const BY_PATH = new Map(HUBS.map((h) => [h.path, h]));
export const getHub = (path) => BY_PATH.get(path.replace(/\/$/, "")) ?? null;

export const hubHeading = (hub) => `Previsão de surf ${hub.in} hoje`;
export const hubTitle = (hub) => `${hubHeading(hub)} | Ondina`;
export const hubDescription = (hub) =>
  `Onde surfar hoje ${hub.in}? ${hub.beaches.length} praias com veredito simples de ondas, vento e maré, atualizado todo dia.`;
export const hubCanonical = (hub) => `${SITE_URL}${hub.path}`;

// Do melhor para o pior. Diferente do COND_ORDER, que põe Storm primeiro.
const RANK = { bom: 0, marola: 1, flat: 2, storm: 3 };
const windowHours = (f) => (f?.bestStart != null && f?.bestEnd != null ? f.bestEnd - f.bestStart + 1 : 0);

// `forecasts` é { nomeDaPraia: resposta da API }. Devolve a lista ordenada e a frase-resumo.
export function rankHub(hub, forecasts) {
  const rows = hub.beaches
    .map((beach) => ({ beach, forecast: forecasts[beach] }))
    .sort((a, b) =>
      (RANK[a.forecast?.cond] ?? 9) - (RANK[b.forecast?.cond] ?? 9)
      || windowHours(b.forecast) - windowHours(a.forecast)
      || a.beach.localeCompare(b.beach, "pt-BR"));

  const known = rows.filter((r) => r.forecast?.cond);
  if (!known.length) return { rows, summary: null, stats: null };

  const good = known.filter((r) => r.forecast.cond === "bom");
  const total = hub.beaches.length;
  let summary;
  if (!good.length) {
    summary = `Hoje nenhuma das ${total} praias ${hub.of} está com veredito Bom.`;
  } else {
    summary = `Hoje ${good.length} de ${total} praias ${hub.of} ${good.length === 1 ? "está com" : "estão com"} veredito Bom.`;
    summary += windowHours(good[0].forecast)
      ? ` A de janela boa mais longa é ${good[0].beach}.`
      : ` Uma delas é ${good[0].beach}.`;
  }
  const stats = {
    good: good.length,
    total,
    best: good.length && windowHours(good[0].forecast) ? good[0].beach : null,
  };
  return { rows, summary, stats };
}
