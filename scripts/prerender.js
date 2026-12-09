// Pré-render para SEO, rodado depois do `vite build` (ver docs/specs/seo/fase-1-fundacao-tecnica.md).
//
// A partir do dist/index.html gerado pelo Vite, grava:
//   dist/index.html              home com title/description próprios e links para todas as praias
//   dist/praia/<slug>/index.html uma por praia, com meta própria e o resumo da previsão
//   dist/surf/<estado>[/<cidade>]/index.html   páginas de estado e cidade
//   dist/app.html                casca limpa, servida nas rotas da SPA sem página própria (vercel.json)
//   dist/404.html                casca com noindex; a Vercel devolve com status 404
//   dist/sobre/index.html        o que é o Ondina
//   dist/como-funciona/index.html  como o veredito é calculado
//   dist/llms.txt                resumo e links para LLMs
//   dist/sitemap.xml             home + sobre + praias + estados e cidades
//
// O texto vai dentro de #root e o React o substitui ao montar. Tem que ser o mesmo
// conteúdo que o app mostra (nada de cloaking). Se a API falhar, as páginas saem sem o
// bloco de previsão e o build segue: nunca quebra por causa disso.

process.env.TZ = "America/Sao_Paulo"; // "hoje" é o dia no Brasil, não o do servidor de build

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BEACHES_META, CONDITIONS, COND_DESCS } from "../src/lib/constants.js";
import { regionName } from "../src/lib/locations.js";
import { beachAbout } from "../src/lib/beachAbout.js";
import { HUBS, rankHub, hubHeading, hubTitle, hubDescription, hubCanonical } from "../src/lib/hubs.js";
import { todaySummary } from "../src/lib/todaySummary.js";
import {
  ABOUT_PATH, ABOUT_URL, ABOUT_TITLE, ABOUT_HEADING, ABOUT_SECTIONS, CANONICAL_SENTENCE,
  HOW_PATH, HOW_URL, HOW_TITLE, HOW_DESCRIPTION,
} from "../src/lib/about.js";
import { nearbyBeaches, hubsOfBeach, hubLinkLabel } from "../src/lib/nearby.js";
import {
  TIDE_PAGES, tideHeading, tideTitle, tideDescription, tideCanonical, tideLabel, tideMeters,
  withTideType, bestBeachToday, ESTIMATE_NOTE,
} from "../src/lib/tidePages.js";
import { getToday, addDays, parseDateLabel, fmtHr } from "../src/lib/dates.js";
import {
  SITE_URL, HOME_TITLE, HOME_DESCRIPTION,
  beachTitle, beachDescription, beachCanonical, beachPlaceShort, beachOgImage,
} from "../src/lib/seo.js";
import { homeJsonLd, aboutJsonLd, beachJsonLd, hubJsonLd, serializeJsonLd } from "../src/lib/jsonLd.js";

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
const API_BASE = (process.env.VITE_API_BASE || "http://localhost:3000").replace(/\/$/, "");
const DAYS = 3; // hoje + 2
// Com cache frio ou no vento reserva (MET Norway) a API pode levar dezenas de segundos.
const TIMEOUT_MS = 60000;
const ATTEMPTS = 3;

const esc = (s) => String(s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ── Meta ────────────────────────────────────────────────────────────────────

function setMeta(html, key, value) {
  const re = new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: <meta ${key}> não encontrada no index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
}

function withHead(html, { title, description, url, image, jsonLd, noindex = false }) {
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  out = setMeta(out, "description", description);
  out = setMeta(out, "og:url", url);
  out = setMeta(out, "og:title", title);
  out = setMeta(out, "og:description", description);
  out = setMeta(out, "twitter:title", title);
  out = setMeta(out, "twitter:description", description);
  out = out.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(url)}$2`);
  if (image) {
    out = setMeta(out, "og:image", image);
    out = setMeta(out, "twitter:image", image);
  }
  if (jsonLd) {
    const script = `<script type="application/ld+json" id="jsonld">${serializeJsonLd(jsonLd)}</script>`;
    out = out.replace("</head>", () => `  ${script}\n</head>`);
  }
  if (noindex) {
    out = out.replace(/\s*<link rel="canonical"[^>]*>/, "");
    out = out.replace("</title>", `</title>\n  <meta name="robots" content="noindex" />`);
  }
  return out;
}

// Quem tem JavaScript vê só a capa (logo, onda e "Carregando…") enquanto o app carrega, e não o
// texto cru piscando. O texto da página continua no HTML para quem lê sem JS. O React apaga tudo
// isso ao montar. A capa só sai antes se o app falhar ao baixar; rede lenta não conta. Por
// garantia (app que baixa mas não monta), ela também sai depois de 60s.
// Só CSS, porque aparece antes do app. Os textos da capa vêm de `content`, fora do HTML indexado.
const WAVE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='12'%3E"
  + "%3Cpath d='M0 6Q8 0 16 6T32 6' fill='none' stroke='black' stroke-width='2'/%3E%3C/svg%3E\") 0 0/32px 12px repeat-x";
const SPLASH = `<style>`
  + `#splash{position:fixed;inset:0;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;`
  + `background:var(--surface-primary,#fff);color:var(--text-primary,#222);font-family:var(--font-family,system-ui,sans-serif);`
  + `animation:splash-out 0s linear 60s forwards}`
  + `#splash::before{content:"Ondina";font-size:32px;font-weight:700;line-height:1}`
  // Onda e texto só entram depois de 300ms: em conexão rápida, aparece só o logo.
  + `#splash i{width:96px;height:12px;background:currentColor;-webkit-mask:${WAVE};mask:${WAVE};opacity:0;`
  + `animation:splash-in .2s linear .3s forwards,splash-wave .8s linear infinite}`
  + `#splash::after{content:"Carregando…";font-size:14px;color:var(--text-secondary,#666);opacity:0;animation:splash-in .2s linear .3s forwards}`
  + `@keyframes splash-wave{to{-webkit-mask-position:32px 0;mask-position:32px 0}}`
  + `@keyframes splash-in{to{opacity:1}}`
  + `@keyframes splash-out{to{visibility:hidden}}`
  + `@media (prefers-reduced-motion:reduce){#splash i{animation:splash-in .2s linear .3s forwards}}`
  + `</style><noscript><style>#splash{display:none}</style></noscript><div id="splash" aria-hidden="true"><i></i></div>`
  + `<script>addEventListener("error",function(e){if(e.target&&e.target.type==="module"){var s=document.getElementById("splash");s&&s.remove()}},true)</script>`;

const withRoot = (html, inner) => html.replace(/<div id="root"><\/div>/, () => `<div id="root">${SPLASH}${inner}</div>`);

// ── Dados ───────────────────────────────────────────────────────────────────

async function fetchOnce(date) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE}/forecast-all?date=${date}`, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (!json.beaches?.length) throw new Error("lista vazia");
    return Object.fromEntries(json.beaches.map((b) => [b.beach, b]));
  } finally {
    clearTimeout(timer);
  }
}

async function fetchDay(date) {
  for (let i = 1; i <= ATTEMPTS; i++) {
    try {
      return await fetchOnce(date);
    } catch (err) {
      const reason = err.name === "AbortError" ? `timeout de ${TIMEOUT_MS / 1000}s` : err.message;
      console.warn(`[prerender] previsão de ${date}, tentativa ${i}/${ATTEMPTS}: ${reason}`);
      if (i < ATTEMPTS) await new Promise((r) => setTimeout(r, 5000 * i));
    }
  }
  console.warn(`[prerender] previsão de ${date} indisponível; páginas saem sem ela`);
  return {};
}

// ── Conteúdo ────────────────────────────────────────────────────────────────

const WRAP = 'style="max-width:680px;margin:0 auto;padding:40px 16px 80px;font-family:system-ui,sans-serif;line-height:1.5"';

// Uma linha por dia: veredito + os números de uma hora representativa (início da melhor
// janela da API ou meio-dia), com os mesmos labels e formatos do app.
function dayBlock(date, f) {
  if (!f?.cond || !f.hours?.length) return "";
  const cond = CONDITIONS[f.cond]?.label ?? f.cond;
  const hour = f.bestStart ?? 12;
  const h = f.hours[hour] ?? f.hours[12];
  const parts = [];
  if (h) {
    parts.push(`Condições às ${fmtHr(h.hour)}: altura total ${h.height}m, período ${h.period}s, vento ${h.windDir} ${h.windSpeed} km/h.`);
  }
  const desc = COND_DESCS[f.cond] ?? "";
  const descEnd = /[.!?]$/.test(desc) ? desc : `${desc}.`;
  return `<section><h2>${esc(parseDateLabel(date))}: ${esc(cond)}</h2>`
    + `<p><strong>${esc(cond)}</strong> — ${esc(descEnd)} ${esc(parts.join(" "))}</p></section>`;
}

// Mesmo conteúdo do componente BeachAbout.
function aboutBlock(name, todayCond) {
  const content = beachAbout(name, todayCond);
  if (!content) return "";
  const note = content.note ? `<p>${esc(content.note)}</p>` : "";
  const ph = content.photo;
  const photo = ph
    ? `<figure><img src="${esc(ph.file)}" width="${ph.width}" height="${ph.height}" alt="${esc(ph.alt)}" loading="lazy"/>`
      + `<figcaption>Foto: ${esc(ph.author)}, <a href="${esc(ph.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(ph.license)}</a>, via <a href="${esc(ph.sourceUrl)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></figcaption></figure>`
    : "";
  const conds = `<ul>${content.conditions.map(({ label, value }) => `<li><strong>${esc(label)}:</strong> ${esc(value)}</li>`).join("")}</ul>`;
  const facts = content.facts.length
    ? `<dl>${content.facts.map(({ label, value }) => `<div><dt>${esc(label)}: </dt><dd>${esc(value)}</dd></div>`).join("")}</dl>` : "";
  const trivia = content.trivia ? `<p>${esc(content.trivia)}</p>` : "";
  const map = `<p><a href="${esc(content.mapUrl)}" target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a></p>`;
  const faq = content.faq.map(({ q, a }) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("");
  return `<h2>Sobre a praia</h2>${photo}${note}<p>${esc(content.about)}</p>${conds}${facts}${trivia}${map}`
    + `<hr/><h2>Perguntas frequentes</h2>${faq}`;
}

// Mesmo conteúdo do componente BeachLinks.
function linksBlock(name) {
  const nearby = nearbyBeaches(name)
    .map(({ name: n, meta }) => `<li><a href="/praia/${meta.slug}">${esc(n)}</a> — ${esc(beachPlaceShort(n))}</li>`).join("");
  const hubs = hubsOfBeach(name)
    .map((h) => `<li><a href="${h.path}">${esc(hubLinkLabel(h))}</a></li>`).join("");
  return (nearby ? `<h2>Praias perto</h2><ul>${nearby}</ul>` : "") + (hubs ? `<ul>${hubs}</ul>` : "");
}

function beachBody(name, days) {
  const meta = BEACHES_META[name];
  const region = regionName(meta.country, meta.state);
  const blocks = days.map(({ date, data }) => dayBlock(date, data[name])).join("");
  const s = todaySummary(name, days[0].data[name]);
  const summary = s ? `<p>${esc(s.before)}<strong>${esc(s.verdict)}</strong>${esc(s.after)}</p>` : "";
  return `<div ${WRAP}>`
    + `<p><a href="/">Ondina</a></p>`
    + `<h1>Previsão de ondas em ${esc(name)}</h1>`
    + `<p>${esc(meta.city)}, ${esc(region)}, ${esc(meta.country)}</p>`
    + summary
    + (blocks || `<p>A previsão de hoje aparece quando a página termina de carregar.</p>`)
    + aboutBlock(name, days[0].data[name]?.cond)
    + linksBlock(name)
    + `<p><a href="/">Ver todas as praias</a></p>`
    + `</div>`;
}

// Mesmo conteúdo da AboutPage.
function sobreBody() {
  const sections = ABOUT_SECTIONS.map(({ title, paragraphs, link }) =>
    `<h2>${esc(title)}</h2>${paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}`
    + (link ? `<p><a href="${link.to}">${esc(link.label)}</a></p>` : "")).join("");
  return `<div ${WRAP}><p><a href="/">Ondina</a></p><h1>${esc(ABOUT_HEADING)}</h1>`
    + `<p>${esc(CANONICAL_SENTENCE)}</p>${sections}</div>`;
}

// A /como-funciona é longa demais para repetir à mão: renderiza o próprio componente,
// passando pelo Vite por causa do JSX e dos imports com "@/".
async function howBody() {
  const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom", logLevel: "error" });
  try {
    const { default: Content } = await vite.ssrLoadModule("/src/components/HowItWorksContent.jsx");
    return renderToStaticMarkup(createElement(Content));
  } finally {
    await vite.close();
  }
}

function llmsTxt() {
  const states = HUBS.filter((h) => !h.parent).map((h) => `- [${hubHeading(h)}](${hubCanonical(h)})`).join("\n");
  return `# Ondina\n\n> ${CANONICAL_SENTENCE}\n\n`
    + `## Sobre\n\n- [O que é e de onde vêm os dados](${ABOUT_URL})\n- [Como o veredito é calculado](${HOW_URL})\n\n`
    + `## Previsão por estado\n\n${states}\n\n`
    + `## Todas as páginas\n\n- [Sitemap](${SITE_URL}/sitemap.xml)\n`;
}

// Praias agrupadas por país → região, na ordem do BEACHES_META.
function homeBody() {
  const groups = new Map();
  for (const [name, meta] of Object.entries(BEACHES_META)) {
    const key = `${meta.country}|${meta.state}`;
    if (!groups.has(key)) groups.set(key, { meta, names: [] });
    groups.get(key).names.push(name);
  }
  const sections = [...groups.values()].map(({ meta, names }) => {
    const label = meta.country === "Brasil" ? regionName(meta.country, meta.state) : `${regionName(meta.country, meta.state)}, ${meta.country}`;
    const items = names.map((n) => `<li><a href="/praia/${BEACHES_META[n].slug}">${esc(n)}</a> — ${esc(beachPlaceShort(n))}</li>`).join("");
    return `<h2>${esc(label)}</h2><ul>${items}</ul>`;
  }).join("");
  return `<div ${WRAP}>`
    + `<h1>Previsão de ondas e surf hoje</h1>`
    + `<p>Vale cair hoje? A gente lê ondas, vento e maré e dá um veredito simples para cada praia: Bom, Marola, Flat ou Storm.</p>`
    + sections
    + `</div>`;
}

// Mesmo conteúdo da HubPage.
function hubBody(hub, forecasts) {
  const { rows, summary } = rankHub(hub, forecasts);
  const link = (href, text) => `<a href="${href}">${esc(text)}</a>`;
  const trail = [link("/", "Brasil"), ...(hub.parent ? [link(hub.parent.path, hub.parent.name)] : []), esc(hub.name)].join(" › ");
  const cities = hub.cities.length
    ? `<h2>Cidades</h2><ul>${hub.cities.map((c) => `<li>${link(c.path, c.name)}</li>`).join("")}</ul>`
    : "";
  const beaches = rows.map(({ beach, forecast }) => {
    const cond = CONDITIONS[forecast?.cond]?.label;
    return `<li>${link(`/praia/${BEACHES_META[beach].slug}`, beach)} — ${esc(beachPlaceShort(beach))}${cond ? `: ${esc(cond)}` : ""}</li>`;
  }).join("");
  return `<div ${WRAP}>`
    + `<p>${trail}</p>`
    + `<h1>${esc(hubHeading(hub))}</h1>`
    + `<p>${esc(summary ?? "A previsão de hoje aparece quando a página termina de carregar.")}</p>`
    + cities
    + `<h2>Veja as condições das praias</h2><ul>${beaches}</ul>`
    + `</div>`;
}

const TIDE_DAYS = 7;

async function fetchTideDay(beach, date) {
  try {
    const res = await fetch(`${API_BASE}/tide?date=${date}&beach=${encodeURIComponent(beach)}`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { tides, source } = await res.json();
    return { date, source, tides: withTideType(tides) };
  } catch (err) {
    console.warn(`[prerender] maré de ${beach} em ${date}: ${err.message}`);
    return null;
  }
}

// Mesmo conteúdo da TidePage (a "próxima maré cheia" fica só no app: aqui envelheceria).
function tideBody(page, days, forecasts) {
  const table = (day) => (day.source !== "marinha" ? `<p>${ESTIMATE_NOTE}</p>` : "")
    + `<ul>${day.tides.map((t) => `<li>${t.hour} — ${tideLabel(t)} — ${tideMeters(t.level)}</li>`).join("")}</ul>`;
  const sections = days.map((d) => `<h2>${esc(parseDateLabel(d.date))}</h2>${table(d)}`);
  const best = bestBeachToday(page, forecasts);
  const surf = `<h2>Surf ${esc(page.surfIn)} hoje</h2>`
    + (best
      ? `<p><a href="/praia/${BEACHES_META[best].slug}">${esc(best)}</a>: ${CONDITIONS.bom.label}</p>`
      : "<p>Nenhuma praia está com veredito Bom agora.</p>")
    + `<p><a href="${page.cta.to}">${esc(page.cta.label)}</a></p>`
    + (page.stateHub ? `<p><a href="${page.stateHub.path}">Todas as praias ${esc(page.stateHub.of)}</a></p>` : "");
  return `<div ${WRAP}>`
    + `<p><a href="/">Ondina</a></p>`
    + `<h1>${esc(tideHeading(page))}</h1>`
    + `<p>Referência: ${esc(page.harborName)}</p>`
    + (sections[0] ?? `<p>A tábua aparece quando a página termina de carregar.</p>`)
    + surf
    + sections.slice(1).join("")
    + `</div>`;
}

function sitemap(urls, lastmod) {
  const body = urls.map((u) => `  <url><loc>${esc(u)}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

// ── Main ────────────────────────────────────────────────────────────────────

const shell = await readFile(path.join(DIST, "index.html"), "utf8");
const today = getToday();
const dates = Array.from({ length: DAYS }, (_, i) => addDays(today, i));
// Um dia por vez: em paralelo, as três listas frias disputam a mesma API e estouram o timeout.
const days = [];
for (const date of dates) days.push({ date, data: await fetchDay(date) });

// Casca limpa para as rotas da SPA (login, favoritas...): sem texto pré-renderizado.
await writeFile(path.join(DIST, "app.html"), shell.replace(/\s*<link rel="canonical"[^>]*>/, ""));
await writeFile(
  path.join(DIST, "404.html"),
  withHead(shell, { title: "Página não encontrada | Ondina", description: HOME_DESCRIPTION, url: SITE_URL, noindex: true }),
);

const homeUrl = `${SITE_URL}/`;
await writeFile(
  path.join(DIST, "index.html"),
  withRoot(withHead(shell, { title: HOME_TITLE, description: HOME_DESCRIPTION, url: homeUrl, jsonLd: homeJsonLd() }), homeBody()),
);

await mkdir(path.join(DIST, ABOUT_PATH), { recursive: true });
await writeFile(
  path.join(DIST, ABOUT_PATH, "index.html"),
  withRoot(withHead(shell, { title: ABOUT_TITLE, description: CANONICAL_SENTENCE, url: ABOUT_URL, jsonLd: aboutJsonLd() }), sobreBody()),
);
await writeFile(path.join(DIST, "llms.txt"), llmsTxt());
await mkdir(path.join(DIST, HOW_PATH), { recursive: true });
await writeFile(
  path.join(DIST, HOW_PATH, "index.html"),
  withRoot(withHead(shell, { title: HOW_TITLE, description: HOW_DESCRIPTION, url: HOW_URL }), await howBody()),
);

let withForecast = 0;
for (const name of Object.keys(BEACHES_META)) {
  const { slug } = BEACHES_META[name];
  if (days.some((d) => d.data[name])) withForecast++;
  const html = withRoot(
    withHead(shell, {
      title: beachTitle(name), description: beachDescription(name), url: beachCanonical(name),
      image: beachOgImage(name), jsonLd: beachJsonLd(name, { todayCond: days[0].data[name]?.cond, modified: today }),
    }),
    beachBody(name, days),
  );
  const dir = path.join(DIST, "praia", slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html);
}

for (const hub of HUBS) {
  const html = withRoot(
    withHead(shell, { title: hubTitle(hub), description: hubDescription(hub), url: hubCanonical(hub), jsonLd: hubJsonLd(hub) }),
    hubBody(hub, days[0].data),
  );
  const dir = path.join(DIST, hub.path);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html);
}

// Uma praia de referência por cidade; poucas de cada vez para não disputar a API.
for (let i = 0; i < TIDE_PAGES.length; i += 5) {
  await Promise.all(TIDE_PAGES.slice(i, i + 5).map(async (page) => {
    const results = await Promise.all(
      Array.from({ length: TIDE_DAYS }, (_, d) => fetchTideDay(page.beach, addDays(today, d))),
    );
    // Só dias seguidos a partir de hoje, para "hoje" nunca ser outro dia.
    const gap = results.indexOf(null);
    const tideDays = gap === -1 ? results : results.slice(0, gap);
    const html = withRoot(
      withHead(shell, { title: tideTitle(page), description: tideDescription(page), url: tideCanonical(page) }),
      tideBody(page, tideDays, days[0].data),
    );
    const dir = path.join(DIST, page.path);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), html);
  }));
}

const urls = [homeUrl, ABOUT_URL, HOW_URL, ...Object.keys(BEACHES_META).map(beachCanonical), ...HUBS.map(hubCanonical), ...TIDE_PAGES.map(tideCanonical)];
await writeFile(path.join(DIST, "sitemap.xml"), sitemap(urls, today));

console.log(`[prerender] ${Object.keys(BEACHES_META).length} praias (${withForecast} com previsão), ${HUBS.length} estados/cidades, ${TIDE_PAGES.length} marés, sitemap com ${urls.length} URLs`);
