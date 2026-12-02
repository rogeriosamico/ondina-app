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
