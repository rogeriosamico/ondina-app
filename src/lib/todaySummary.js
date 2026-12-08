// Frase de resposta direta sobre hoje, no topo da praia. Usada pelo app e pelo pré-render.
// Sem imports com "@/": o script do build roda no Node puro.
import { CONDITIONS } from "./constants.js";
import { getBestHourRanges } from "./tides.js";
import { fmtHr } from "./dates.js";

const WIND = { offshore: "terral", onshore: "maral", cross: "lateral" };

// Devolve as partes para quem exibe poder pôr o veredito em negrito (terminology.md).
// Os números são os da primeira "Melhor hora"; sem ela (dia Flat), os do meio-dia.
export function todaySummary(name, forecast) {
  const verdict = CONDITIONS[forecast?.cond]?.label;
  const ranges = getBestHourRanges(forecast?.hours);
  const hour = forecast?.hours?.[ranges[0]?.start ?? 12];
  if (!verdict || !hour) return null;

  const wind = WIND[hour.windType];
  const height = String(hour.height).replace(".", ",");
  const best = ranges.length
    ? ` Melhor hora: ${ranges.map((r) => `das ${fmtHr(r.start)} às ${fmtHr(r.end)}`).join(" e ")}.`
    : "";
  return {
    before: `Hoje em ${name}: `,
    verdict,
    after: `, com ondas de ${height} m${wind ? ` e vento ${wind}` : ""}.${best}`,
  };
}
