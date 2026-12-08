// Texto da página /sobre e do llms.txt. Usado pelo app (AboutPage) e pelo pré-render.
// Sem imports com "@/": o script do build roda no Node puro.
// CANONICAL_SENTENCE é a frase oficial: repetir igual em perfis e diretórios.
import { BEACHES_META } from "./constants.js";
import { SITE_URL } from "./seo.js";

export const CANONICAL_SENTENCE =
  "Ondina é um app gratuito de previsão de ondas e surf para praias do Brasil, que diz em linguagem simples se vale a pena cair na água hoje.";

export const HOW_PATH = "/como-funciona";
export const HOW_URL = `${SITE_URL}${HOW_PATH}`;
export const HOW_TITLE = "Como o Ondina lê o mar";
export const HOW_DESCRIPTION = "Como o Ondina calcula o veredito de cada praia: ondas, período, vento, maré e o perfil do pico.";
export const HOW_LINK = "Entenda o cálculo em detalhes";

export const ABOUT_PATH = "/sobre";
export const ABOUT_URL = `${SITE_URL}${ABOUT_PATH}`;
export const ABOUT_TITLE = "Sobre o Ondina: previsão de ondas e surf";
export const ABOUT_HEADING = "Sobre o Ondina";

const all = Object.values(BEACHES_META);
const brazil = all.filter((m) => m.country === "Brasil");
const states = new Set(brazil.map((m) => m.state)).size;

export const ABOUT_SECTIONS = [
  {
    title: "Como funciona o veredito",
    link: { to: HOW_PATH, label: HOW_LINK },
    paragraphs: [
      "Cada praia recebe um de quatro vereditos: Flat (não vale a pena), Marola (vai depender), Bom (vai surfar!) ou Storm (cuidado).",
      "A gente olha o tamanho e o período das ondas, o vento, a maré e o perfil de cada praia: de onde o swell entra bem e qual maré ajuda ou atrapalha.",
      "Hoje o veredito é calibrado para quem surfa de longboard. É previsão, não câmera: o que chega na areia pode variar.",
    ],
  },
  {
    title: "De onde vêm os dados",
    paragraphs: [
      "Ondas, vento e clima vêm de modelos de previsão abertos, principalmente o Open-Meteo.",
      "A maré das praias do Brasil vem da tábua de marés da Marinha. Quando não há tábua, é uma estimativa do modelo marinho.",
    ],
  },
  {
    title: "Quais praias",
    paragraphs: [
      `São ${all.length} praias: ${brazil.length} em ${states} estados do Brasil e ${all.length - brazil.length} fora do país.`,
    ],
  },
];
