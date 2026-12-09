// Trava de consistência do bloco "Sobre a praia" (roda no prebuild e com `npm run check:about`).
// Falha se: praia sem entrada em beachNotes.js; campo preenchido sem fonte; foto sem licença/crédito
// ou sem arquivo; entrada de praia que não existe em BEACHES_META. Sempre imprime a cobertura por campo.
// Sem imports com "@/": roda no Node puro.
import { existsSync } from "node:fs";
import { BEACHES_META } from "../src/lib/constants.js";
import { BEACH_NOTES } from "../src/data/beachNotes.js";

const FIELDS = ["note", "bottom", "level", "wind", "season", "crowd", "access", "hazards", "trivia", "map", "photo"];
const PHOTO_KEYS = ["file", "width", "height", "alt", "author", "license", "licenseUrl", "sourceUrl"];
const errors = [];
const cover = Object.fromEntries(FIELDS.map((f) => [f, 0]));
const names = Object.keys(BEACHES_META);

for (const name of names) {
  if (!(name in BEACH_NOTES)) { errors.push(`${name}: sem entrada em beachNotes.js (use {} se pesquisou e não achou fonte)`); continue; }
  const raw = BEACH_NOTES[name];
  const e = typeof raw === "string" ? { note: raw } : raw;
  for (const f of FIELDS) {
    if (!e[f]) continue;
    cover[f]++;
    if (f === "note") continue; // nota antiga, escrita à mão a partir do BEACHES.md
    if (!e.sources?.[f]?.length) errors.push(`${name}: campo "${f}" sem fonte em sources.${f}`);
  }
  if (e.photo) {
    for (const k of PHOTO_KEYS) if (!e.photo[k]) errors.push(`${name}: foto sem "${k}"`);
    if (e.photo.focus && !/^\d{1,3}% \d{1,3}%$/.test(e.photo.focus)) errors.push(`${name}: foto com "focus" inválido (use "50% 100%")`);
    if (e.photo.file && !existsSync(new URL(`../public${e.photo.file}`, import.meta.url))) errors.push(`${name}: arquivo da foto não existe (${e.photo.file})`);
  }
}
for (const name of Object.keys(BEACH_NOTES)) if (!BEACHES_META[name]) errors.push(`${name}: está em beachNotes.js mas não em BEACHES_META`);

console.log(`[check-about] cobertura em ${names.length} praias:`);
for (const f of FIELDS) console.log(`  ${f.padEnd(8)} ${String(cover[f]).padStart(3)}  (${Math.round((cover[f] / names.length) * 100)}%)`);
if (errors.length) { console.error(`[check-about] ${errors.length} erro(s):\n- ${errors.join("\n- ")}`); process.exit(1); }
console.log("[check-about] ok");
