// Páginas de tábua de maré (/mare/{cidade}). Usado pelo app (TidePage) e pelo pré-render.
// Sem imports com "@/": o script do build roda no Node puro.
import { BEACHES_META } from "./constants.js";
import { BEACH_HARBORS } from "../data/beachHarbors.js";
import { haversineKm } from "./geo.js";
import { HUBS, rankHub } from "./hubs.js";
import { parseTidePts } from "./tides.js";
import { SITE_URL } from "./seo.js";

// Cidade só ganha página se o porto da tábua estiver a até esta distância (linha reta).
const MAX_KM = 60;

// Posição aproximada dos portos, só para medir a distância até as praias.
const HARBORS = {
  pe01: ["Fernando de Noronha", -3.835, -32.405], pe02: ["Porto do Recife", -8.055, -34.870],
  pe03: ["Porto de Suape", -8.39, -34.96], rn04: ["Porto de Natal", -5.77, -35.21],
  pb01: ["Porto de Cabedelo", -6.97, -34.84], ce01: ["Terminal do Pecém", -3.54, -38.80],
  ce02: ["Porto de Mucuripe", -3.71, -38.48], pi01: ["Porto de Luís Correia", -2.87, -41.66],
  ma01: ["Porto de São Luís", -2.53, -44.30], al01: ["Porto de Maceió", -9.68, -35.72],
  se02: ["Capitania dos Portos de Sergipe", -10.93, -37.05], ba01: ["Porto de Madre de Deus", -12.75, -38.62],
  ba03: ["Porto de Salvador", -12.97, -38.52], ba04: ["Porto de Ilhéus", -14.78, -39.03],
  es01: ["Terminal de Barra do Riacho", -19.84, -40.05], es02: ["Porto de Tubarão", -20.29, -40.24],
  es05: ["Terminal da Ponta do Ubu", -20.78, -40.57], rj02: ["Terminal de Imbetiba", -22.39, -41.77],
  rj03: ["Porto do Rio de Janeiro", -22.90, -43.17], rj05: ["Porto do Forno", -22.97, -42.01],
  rj07: ["Porto de Angra dos Reis", -23.01, -44.32], sp01: ["Porto de São Sebastião", -23.81, -45.40],
  sp02: ["Porto de Santos", -23.96, -46.30], pr03: ["Barra de Paranaguá", -25.52, -48.40],
  sc02: ["Porto de Itajaí", -26.90, -48.65], sc03: ["Porto de Florianópolis", -27.59, -48.56],
  sc04: ["Porto de Imbituba", -28.23, -48.66],
};

const slugify = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function buildPages() {
  const cities = new Map();
  for (const [beach, meta] of Object.entries(BEACHES_META)) {
    if (meta.country !== "Brasil") continue;
    const key = `${meta.state}|${meta.city}`;
    if (!cities.has(key)) cities.set(key, { city: meta.city, beaches: [] });
    cities.get(key).beaches.push(beach);
  }

  const pages = [];
  for (const { city, beaches } of cities.values()) {
    // A praia mais perto do seu porto define a referência da cidade.
    const [ref] = beaches
      .map((beach) => {
        const harbor = HARBORS[BEACH_HARBORS[beach]];
        const { lat, lng } = BEACHES_META[beach];
        return harbor && { beach, harbor: BEACH_HARBORS[beach], name: harbor[0], km: haversineKm(lat, lng, harbor[1], harbor[2]) };
      })
      .filter(Boolean)
      .sort((a, b) => a.km - b.km);
    if (!ref || ref.km > MAX_KM) continue;

    const cityHub = HUBS.find((h) => h.parent && h.name === city && h.beaches.includes(beaches[0]));
    const hub = cityHub ?? HUBS.find((h) => !h.parent && h.beaches.includes(beaches[0])) ?? null;
    pages.push({
      path: `/mare/${slugify(city)}`, city, beaches, hub,
      beach: ref.beach, harbor: ref.harbor, harborName: ref.name, km: ref.km,
      surfIn: cityHub?.in ?? `em ${city}`,
      // Botão principal do card de surf: a página da cidade; sem ela, a praia da cidade.
      cta: cityHub
        ? { to: cityHub.path, label: `Ver previsão ${cityHub.in}` }
        : { to: `/praia/${BEACHES_META[ref.beach].slug}`, label: `Ver previsão de ${ref.beach}` },
      stateHub: cityHub ? null : hub,
    });
  }
  return pages.sort((a, b) => a.city.localeCompare(b.city, "pt-BR"));
}

export const TIDE_PAGES = buildPages();
const BY_PATH = new Map(TIDE_PAGES.map((p) => [p.path, p]));
export const getTidePage = (path) => BY_PATH.get(path.replace(/\/$/, "")) ?? null;

export const tideHeading = (page) => `Tábua de maré ${page.city} hoje`;
export const tideTitle = (page) => {
  const long = `${tideHeading(page)}: maré cheia e baixa | Ondina`;
  return long.length <= 60 ? long : `${tideHeading(page)} | Ondina`;
};
export const tideDescription = (page) =>
  `Horários e alturas da maré cheia e baixa em ${page.city}, hoje e nos próximos 6 dias. Referência: ${page.harborName}.`;
export const tideCanonical = (page) => `${SITE_URL}${page.path}`;

export const tideLabel = (t) => (t.high ? "Maré cheia" : "Maré baixa");
export const tideMeters = (v) => `${v.toFixed(2).replace(".", ",")} m`;
export const ESTIMATE_NOTE = "Sem tábua oficial para este dia: horários estimados por modelo.";

export function withTideType(tides) {
  const pts = parseTidePts(tides);
  return tides.map((t, i) => ({ ...t, high: pts[i].high }));
}

// A melhor praia da cidade hoje, só se estiver Bom.
export function bestBeachToday(page, forecasts) {
  const { rows } = rankHub({ beaches: page.beaches, of: "" }, forecasts);
  return rows[0]?.forecast?.cond === "bom" ? rows[0].beach : null;
}
