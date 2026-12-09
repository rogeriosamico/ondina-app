// Texto de "Sobre a praia" e das perguntas frequentes, gerado do perfil da praia.
// Usado pelo app (BeachAbout) e pelo pré-render, para os dois saírem iguais.
// Sem imports com "@/": o script do build roda no Node puro.
import { BEACHES_META, CONDITIONS, COND_DESCS } from "./constants.js";
import { regionName } from "./locations.js";
import { BEACH_PROFILES } from "../data/beachProfiles.js";
import { BEACH_NOTES } from "../data/beachNotes.js";

const DIRS = {
  N: "norte", NE: "nordeste", E: "leste", SE: "sudeste",
  S: "sul", SO: "sudoeste", O: "oeste", NO: "noroeste",
};
const TIDES = { low: "maré baixa", mid: "meia maré", high: "maré cheia" };

const list = (items, last = "e") =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${last} ${items.at(-1)}`;
const dirs = (codes = []) => list(codes.map((c) => DIRS[c] ?? c));
const tides = (phases = []) => list(phases.map((p) => TIDES[p]), "ou");
const sentence = (text) => (/[.!?]$/.test(text) ? text : `${text}.`);

function aboutText(name, meta, p) {
  const region = regionName(meta.country, meta.state);
  const where = [...new Set([meta.city, region, meta.country === "Brasil" ? null : meta.country])]
    .filter(Boolean).join(", ");
  const swell = dirs(p.idealSwellDirs);
  const out = [`Onde fica: ${where}.`];
  if (p.idealTide) {
    out.push(`O pico costuma funcionar melhor na ${tides(p.idealTide)}, com swell de ${swell} e período a partir de ${p.minPeriod}s.`);
  } else {
    out.push(`O que mais pesa aqui é o swell: de ${swell}, com período a partir de ${p.minPeriod}s, costuma ser o melhor cenário.`);
  }
  if (p.badSwellDirs?.length) out.push(`Ondulação de ${dirs(p.badSwellDirs)} tende a piorar a condição.`);
  return out.join(" ");
}

function tideAnswer(p) {
  if (!p.idealTide) return "Aqui a maré não entra no nosso veredito. A gente olha principalmente swell e vento.";
  const bad = p.badTide ? ` Na ${tides(p.badTide)}, a condição costuma cair.` : "";
  return `Costuma ser a ${tides(p.idealTide)}.${bad}`;
}

// Aceita a nota antiga (string) ou o objeto com campos extras.
const normalizeNote = (raw) => (typeof raw === "string" ? { note: raw } : raw ?? {});

const FACT_LABELS = [
  ["bottom", "Fundo"], ["level", "Nível"], ["wind", "Vento bom"], ["season", "Melhor época"],
  ["crowd", "Crowd"], ["access", "Acesso"], ["hazards", "Perigos"],
];

// Condição ideal, tirada do perfil: vale para todas as praias. `icon` é a chave do ícone no componente.
function conditionItems(p) {
  const items = [{ icon: "swell", label: "Swell", value: dirs(p.idealSwellDirs) }];
  if (p.idealTide) items.push({ icon: "tide", label: "Maré", value: tides(p.idealTide) });
  items.push({ icon: "period", label: "Período", value: `a partir de ${p.minPeriod}s` });
  if (p.offshoreDirs?.length) items.push({ icon: "wind", label: "Vento", value: `de ${dirs(p.offshoreDirs)} (terral)` });
  return items;
}

// `extra.map` ({ lat, lng }) corrige só o botão do mapa quando a coordenada da praia não cai no pico.
export const mapUrl = (meta) => `https://www.google.com/maps/search/?api=1&query=${meta.lat},${meta.lng}`;

// `todayCond` é o veredito de hoje; sem previsão, a pergunta sobre hoje não aparece.
export function beachAbout(name, todayCond) {
  const meta = BEACHES_META[name];
  const profile = BEACH_PROFILES[name];
  if (!meta || !profile) return null;

  const faq = [];
  if (CONDITIONS[todayCond]) {
    faq.push({
      q: `Tem onda hoje em ${name}?`,
      a: `A previsão de hoje marca ${CONDITIONS[todayCond].label}. ${sentence(COND_DESCS[todayCond])}`,
    });
  }
  faq.push(
    { q: `Qual a melhor maré pra surfar em ${name}?`, a: tideAnswer(profile) },
    {
      q: `Que swell funciona em ${name}?`,
      a: `Swell de ${dirs(profile.idealSwellDirs)} costuma ser o melhor.`
        + (profile.badSwellDirs?.length ? ` De ${dirs(profile.badSwellDirs)}, a condição tende a piorar.` : ""),
    },
    { q: `Qual o período de onda ideal em ${name}?`, a: `A partir de ${profile.minPeriod}s o swell certo costuma render mais.` },
  );

  const extra = normalizeNote(BEACH_NOTES[name]);
  const facts = FACT_LABELS.filter(([k]) => extra[k]).map(([k, label]) => ({ label, value: extra[k] }));

  // Perguntas novas só aparecem quando o dado existe.
  const windText = extra.wind ?? (profile.offshoreDirs?.length ? `Vento de ${dirs(profile.offshoreDirs)} (terral).` : null);
  if (extra.season) faq.push({ q: `Qual a melhor época para surfar em ${name}?`, a: sentence(extra.season) });
  if (extra.level) faq.push({ q: `${name} é boa pra qual nível?`, a: sentence(extra.level) });
  if (windText) faq.push({ q: `Qual vento é bom em ${name}?`, a: sentence(windText) });
  if (extra.access) faq.push({ q: `Como chegar em ${name}?`, a: sentence(extra.access) });
  if (extra.hazards) faq.push({ q: `Tem perigo em ${name}?`, a: sentence(extra.hazards) });

  return {
    about: aboutText(name, meta, profile),
    note: extra.note ?? null,
    conditions: conditionItems(profile),
    facts,
    trivia: extra.trivia ?? null,
    photo: extra.photo ?? null,
    mapUrl: mapUrl(extra.map ?? meta),
    faq,
  };
}
