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

export function beachTitle(name) {
  return `Previsão de ondas em ${name}, ${beachPlaceShort(name)} hoje | Ondina`;
}

export function beachDescription(name) {
  return `Vale cair hoje em ${name}? Ondas, vento e maré com veredito simples, atualizado todo dia.`;
}

// Canonical sempre sem ?data=, para não indexar uma página por dia.
export function beachCanonical(name) {
  return `${SITE_URL}/praia/${BEACHES_META[name].slug}`;
}

export const NOT_FOUND_TITLE = "Página não encontrada | Ondina";
