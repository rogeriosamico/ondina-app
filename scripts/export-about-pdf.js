// Gera um PDF único com o conteúdo de "Sobre a praia" de todas as praias, para conferir sem abrir o app.
// Usa a mesma beachAbout() do app e do pré-render, então o PDF é o que vai ao ar. Rodar só quando quiser conferir:
//   npm run export:about-pdf        -> docs/review/sobre-a-praia.pdf
// Precisa do Google Chrome instalado (usa o modo headless para imprimir o HTML).
// Sem imports com "@/": roda no Node puro.
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { BEACHES_META } from "../src/lib/constants.js";
import { regionName } from "../src/lib/locations.js";
import { BEACH_NOTES } from "../src/data/beachNotes.js";
import { beachAbout } from "../src/lib/beachAbout.js";

const root = path.dirname(fileURLToPath(import.meta.url)) + "/..";
const outDir = path.join(root, "docs/review");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const FIELDS = [["bottom", "Fundo"], ["level", "Nível"], ["wind", "Vento bom"], ["season", "Melhor época"], ["crowd", "Crowd"], ["access", "Acesso"], ["hazards", "Perigos"], ["trivia", "Curiosidade"]];

const byGroup = {};
for (const [name, meta] of Object.entries(BEACHES_META)) {
  const group = meta.country === "Brasil" ? `${regionName(meta.country, meta.state)} (${meta.state})` : meta.country;
  (byGroup[group] ??= []).push(name);
}
const groups = Object.keys(byGroup).sort((a, b) => a.localeCompare(b, "pt"));
const cover = Object.fromEntries(FIELDS.map(([k]) => [k, 0])); cover.photo = 0; cover.note = 0;

function beachHtml(name) {
  const meta = BEACHES_META[name];
  const c = beachAbout(name, null);
  const raw = BEACH_NOTES[name];
  const e = typeof raw === "string" ? { note: raw } : raw ?? {};
  if (e.note) cover.note++;
  if (e.photo) cover.photo++;
  const sources = e.sources ?? {};
  const facts = FIELDS.filter(([k]) => e[k]).map(([k, label]) => {
    cover[k]++;
    return `<tr><td class="l">${label}</td><td>${esc(e[k])}</td><td class="s">${(sources[k] ?? []).map(esc).join("<br>") || "<b>sem fonte</b>"}</td></tr>`;
  }).join("");
  const missing = FIELDS.filter(([k]) => !e[k]).map(([, l]) => l).join(", ");
  const photo = e.photo
    ? `<div class="photo"><img src="${pathToFileUrl(path.join(root, "public", e.photo.file))}" style="object-position:${esc(e.photo.focus ?? "50% 50%")}"><div class="cap">Foto: ${esc(e.photo.author)}, ${esc(e.photo.license)}, via Wikimedia Commons<br>${esc(e.photo.sourceUrl)}</div></div>`
    : `<div class="nophoto">sem foto</div>`;
  return `<section class="beach"><h3>${esc(name)} <small>${esc(meta.city)}${meta.state ? ` · ${esc(meta.state)}` : ""}</small></h3>
${photo}
${c.note ? `<p><b>Nota:</b> ${esc(c.note)}</p>` : ""}
<p>${esc(c.about)}</p>
<p><b>Condições ideais (do perfil):</b> ${c.conditions.map((i) => `${esc(i.label)}: ${esc(i.value)}`).join(" · ")}</p>
${facts ? `<table><tr><th>Campo</th><th>Texto</th><th>Fonte</th></tr>${facts}</table>` : ""}
<p class="miss">Sem fonte (omitido): ${missing || "nenhum"}</p>
<p><b>Mapa:</b> ${esc(c.mapUrl)}</p>
<p><b>Perguntas frequentes:</b></p><ul>${c.faq.map((f) => `<li><b>${esc(f.q)}</b> ${esc(f.a)}</li>`).join("")}</ul></section>`;
}
const pathToFileUrl = (p) => "file://" + encodeURI(p);

const body = groups.map((g) => `<h2>${esc(g)}</h2>${byGroup[g].sort((a, b) => a.localeCompare(b, "pt")).map(beachHtml).join("")}`).join("");
const total = Object.keys(BEACHES_META).length;
const toc = groups.map((g) => `<li>${esc(g)} — ${byGroup[g].length}</li>`).join("");
const covRows = [["note", "Nota"], ...FIELDS, ["photo", "Foto"]].map(([k, l]) => `<tr><td>${l}</td><td>${cover[k]}</td><td>${Math.round((cover[k] / total) * 100)}%</td></tr>`).join("");

const html = `<!doctype html><meta charset="utf-8"><title>Sobre a praia — conferência</title><style>
body{font:11px/1.45 -apple-system,Helvetica,Arial,sans-serif;color:#222;margin:0}h1{font-size:22px}h2{font-size:16px;border-bottom:2px solid #222;padding-bottom:4px;margin-top:28px;page-break-before:always}
h3{font-size:13px;margin:0 0 6px}h3 small{font-weight:normal;color:#666}.beach{break-inside:avoid;page-break-inside:avoid;margin:0 0 18px;padding-bottom:12px;border-bottom:1px solid #ddd}
.photo img{width:100%;aspect-ratio:2/1;object-fit:cover;border-radius:6px}.cap{font-size:8px;color:#888;margin:2px 0 6px}.nophoto{font-size:9px;color:#aaa;margin:2px 0 6px}
table{border-collapse:collapse;width:100%;margin:6px 0}td,th{border:1px solid #ccc;padding:3px 5px;vertical-align:top;text-align:left}th{background:#f2f2f2}.l{width:70px;font-weight:bold}.s{font-size:8px;color:#555;width:38%}
.miss{color:#a05d19;font-size:9px}ul{margin:2px 0 0 16px;padding:0}p{margin:4px 0}</style>
<h1>Sobre a praia — conferência</h1><p>${total} praias. Gerado em ${new Date().toISOString().slice(0, 10)} a partir de beachNotes.js e do perfil de cada praia (mesmo texto do app e do HTML pré-renderizado).</p>
<h2 style="page-break-before:avoid">Cobertura</h2><table style="width:300px"><tr><th>Campo</th><th>Praias</th><th>%</th></tr>${covRows}</table>
<h2 style="page-break-before:avoid">Sumário</h2><ul>${toc}</ul>${body}`;

mkdirSync(outDir, { recursive: true });
const htmlPath = path.join(outDir, "sobre-a-praia.html");
writeFileSync(htmlPath, html);
if (!existsSync(CHROME)) { console.error(`Chrome não encontrado em ${CHROME}; abra ${htmlPath} no navegador e imprima em PDF.`); process.exit(1); }
const pdf = path.join(outDir, "sobre-a-praia.pdf");
execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", "--no-pdf-header-footer", `--print-to-pdf=${pdf}`, "file://" + htmlPath], { stdio: "ignore" });
console.log(`[export-about-pdf] ${total} praias -> ${pdf}`);
