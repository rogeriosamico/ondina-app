// Copia os perfis de praia da API para o app: o build na Vercel não enxerga o outro repositório.
// Rodar na máquina sempre que um perfil mudar: node scripts/sync-profiles.js
import { writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { BEACH_PROFILES } = require("../../ondina-api/data/beach-profiles.js");

const lines = Object.entries(BEACH_PROFILES)
  .map(([name, profile]) => `  ${JSON.stringify(name)}: ${JSON.stringify(profile)},`)
  .join("\n");

await writeFile(
  new URL("../src/data/beachProfiles.js", import.meta.url),
  `// Gerado por scripts/sync-profiles.js a partir de ondina-api/data/beach-profiles.js. Não editar à mão.\n`
    + `export const BEACH_PROFILES = {\n${lines}\n};\n`,
);
console.log(`[sync-profiles] ${Object.keys(BEACH_PROFILES).length} perfis`);

// Porto da tábua de maré de cada praia (usado pelas páginas /mare).
const { getBeach } = require("../../ondina-api/data/beaches.js");
const { BEACHES_META } = await import("../src/lib/constants.js");
const harbors = Object.keys(BEACHES_META)
  .filter((name) => getBeach(name)?.harbor)
  .map((name) => `  ${JSON.stringify(name)}: ${JSON.stringify(getBeach(name).harbor)},`)
  .join("\n");
await writeFile(
  new URL("../src/data/beachHarbors.js", import.meta.url),
  `// Gerado por scripts/sync-profiles.js a partir de ondina-api/data/beaches.js. Não editar à mão.\n`
    + `export const BEACH_HARBORS = {\n${harbors}\n};\n`,
);
