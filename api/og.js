// Imagem de preview (1200×630) de cada praia: /api/og?slug=maresias
// É o que aparece quando o link é colado no WhatsApp. Qualquer falha cai no og-image.png.
import { readFile } from "node:fs/promises";
import { ImageResponse } from "@vercel/og";
import { BEACHES_META, CONDITIONS, SLUG_TO_BEACH, beachShortName } from "../src/lib/constants.js";
import { getToday, parseDateLabel } from "../src/lib/dates.js";
import { beachPlaceShort } from "../src/lib/seo.js";

process.env.TZ = "America/Sao_Paulo"; // "hoje" é o dia no Brasil, não o do servidor

const API_BASE = (process.env.VITE_API_BASE || "https://swellcheck.vercel.app").replace(/\/$/, "");
const TIMEOUT_MS = 6000; // quem monta o preview desiste rápido
const MAX_AGE = 6 * 60 * 60;

// Mesmos valores dos tokens em src/index.css (a imagem não lê CSS).
const BG = "#F7F7F7";
const TEXT = "#282828";
const TEXT_SECONDARY = "#6C6C6C";
const COND_COLORS = { flat: "#A05D19", marola: "#C1A200", bom: "#009751", storm: "#BA0000" };

const font = (weight) => readFile(new URL(`./_og/space-grotesk-latin-${weight}-normal.woff`, import.meta.url));

const el = (style, children) => ({ type: "div", props: { style: { display: "flex", ...style }, children } });

// Não deixa o cache atravessar a meia-noite: a imagem diz "Hoje".
function secondsToCache() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return Math.max(60, Math.min(MAX_AGE, Math.floor((midnight - now) / 1000)));
}

function fallback(request) {
  return new Response(null, {
    status: 302,
    headers: { Location: new URL("/og-image.png", request.url).href, "Cache-Control": "public, max-age=0, s-maxage=60" },
  });
}

export async function GET(request) {
  const slug = new URL(request.url).searchParams.get("slug");
  const name = Object.hasOwn(SLUG_TO_BEACH, slug) ? SLUG_TO_BEACH[slug] : null;
  if (!name || !BEACHES_META[name]) return fallback(request);

  try {
    const today = getToday();
    const res = await fetch(
      `${API_BASE}/forecast?beach=${encodeURIComponent(name)}&date=${today}`,
      { signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const forecast = await res.json();
    const cond = CONDITIONS[forecast.cond];
    if (!cond) throw new Error("sem veredito");
    // Mesma hora representativa do pré-render: início da melhor janela, ou meio-dia.
    const hour = forecast.hours?.[forecast.bestStart ?? 12] ?? forecast.hours?.[12];

    const title = beachShortName(name);
    const image = el(
      { width: "100%", height: "100%", flexDirection: "column", justifyContent: "space-between", padding: 72, background: BG, color: TEXT, fontFamily: "Space Grotesk" },
      [
        el({ justifyContent: "space-between", alignItems: "center" }, [
          el({ fontSize: 40, fontWeight: 700 }, "Ondina"),
          el({ fontSize: 28, color: TEXT_SECONDARY }, parseDateLabel(today)),
        ]),
        el({ flexDirection: "column" }, [
          el({ fontSize: title.length > 18 ? 68 : 92, fontWeight: 700, lineHeight: 1.1 }, title),
          el({ fontSize: 34, color: TEXT_SECONDARY, marginTop: 8 }, beachPlaceShort(name)),
        ]),
        el({ justifyContent: "space-between", alignItems: "flex-end" }, [
          el({ fontSize: 160, fontWeight: 700, lineHeight: 1, color: COND_COLORS[forecast.cond] }, cond.label),
          hour
            ? el({ flexDirection: "column", alignItems: "flex-end" }, [
                el({ fontSize: 28, color: TEXT_SECONDARY }, "Altura total"),
                el({ fontSize: 72, fontWeight: 700, lineHeight: 1.1 }, `${hour.height}m`),
              ])
            : el({}, ""),
        ]),
      ],
    );

    const png = new ImageResponse(image, {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Space Grotesk", data: await font(400), weight: 400 },
        { name: "Space Grotesk", data: await font(700), weight: 700 },
      ],
    });
    // Lê inteira aqui: erro de desenho também cai no fallback.
    return new Response(await png.arrayBuffer(), {
      headers: { "Content-Type": "image/png", "Cache-Control": `public, max-age=0, s-maxage=${secondsToCache()}` },
    });
  } catch (err) {
    console.error(`[og] ${name}: ${err.message}`);
    return fallback(request);
  }
}
