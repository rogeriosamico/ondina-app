// Título, descrição e canonical de cada página. Usado pelo app (useDocumentMeta) e pelo
// pré-render do build (scripts/prerender.js), para os dois saírem iguais.
// Sem imports com "@/": o script do build roda no Node puro.
import { BEACHES_META } from "./constants.js";

export const SITE_URL = "https://www.ondina.surf";

export const HOME_TITLE = "Ondina — Previsão de ondas e surf hoje nas praias do Brasil";
export const HOME_DESCRIPTION =
  "Vale cair hoje? Previsão de ondas, vento e maré com veredito simples para as praias do Brasil, atualizada todo dia.";

// "Cidade (UF)" no Brasil, "Cidade, País" fora dele.
export function beachPlaceShort(name) {
  const meta = BEACHES_META[name];
  if (!meta) return "";
  return meta.country === "Brasil" ? `${meta.city} (${meta.state})` : `${meta.city}, ${meta.country}`;
}

// Título com no máximo 60 caracteres em todas as praias: o Google corta acima disso e o
// Bing acusa erro acima de 70. Por isso só a UF (ou o país); a cidade e o "hoje" vão na description.
export function beachTitle(name) {
  const meta = BEACHES_META[name];
  const where = meta.country === "Brasil" ? meta.state : meta.country;
  return `Previsão de ondas em ${name}, ${where} | Ondina`;
}

const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// A cidade some quando o nome da praia já a contém ("São Miguel do Gostoso", "Praia Grande (Ubatuba)").
export function beachDescription(name) {
  const city = BEACHES_META[name].city;
  const where = norm(name).includes(norm(city)) ? name : `${name}, ${city}`;
  return `Vale cair hoje em ${where}? Ondas, vento e maré com veredito simples, atualizado todo dia.`;
}

// Canonical sempre sem ?data=, para não indexar uma página por dia.
export function beachCanonical(name) {
  return `${SITE_URL}/praia/${BEACHES_META[name].slug}`;
}

// Imagem de preview com o veredito do dia (api/og.js).
export function beachOgImage(name) {
  return `${SITE_URL}/api/og?slug=${BEACHES_META[name].slug}`;
}

export const NOT_FOUND_TITLE = "Página não encontrada | Ondina";
