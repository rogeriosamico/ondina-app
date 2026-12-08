// Infográficos da página /como-funciona (HowItWorksPage).
// SVG inline com tokens do app: interface em tons de cinza, cor só para condição.
import { CONDITIONS } from "@/lib/constants";

const LEVELS = ["flat", "marola", "bom", "storm"];
const SOLID = {
  flat: "var(--surface-flat-solid)",
  marola: "var(--surface-marola-solid)",
  bom: "var(--surface-bom-solid)",
  storm: "var(--surface-storm-solid)",
};

const caption = { fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.4 };
const svgText = { fontFamily: "var(--font-family)", fill: "var(--text-secondary)" };

function Figure({ children, note }) {
  return (
    <figure className="hiw-figure">
      {children}
      {note && <figcaption style={{ ...caption, marginTop: 8 }}>{note}</figcaption>}
    </figure>
  );
}

// Escada de 4 degraus com o degrau atual destacado.
export function Ladder({ value, height = 26 }) {
  return (
    <div style={{ display: "flex", gap: 3, width: "100%" }} aria-label={`Veredito: ${CONDITIONS[value]?.label}`}>
      {LEVELS.map(l => {
        const on = l === value;
        return (
          <div key={l} style={{
            flex: 1, height, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 10, fontWeight: on ? 700 : 400,
            background: on ? SOLID[l] : "var(--surface-terciary)",
            color: on ? "#fff" : "var(--text-secondary)",
          }}>
            {CONDITIONS[l].label}
          </div>
        );
      })}
    </div>
  );
}

// ── Visão geral: a escada do veredito ───────────────────────────────────────
export function VerdictLadderGraphic() {
  return (
    <Figure note="Toda hora começa num degrau definido pelo tamanho da onda. Cada pergunta seguinte pode subir ou descer um degrau.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, alignItems: "end" }}>
        {LEVELS.map((l, i) => (
          <div key={l} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{
              width: "100%", height: 22 + i * 18, borderRadius: 6,
              background: `var(--surface-${l}-gradient)`, borderTop: `3px solid ${SOLID[l]}`,
            }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: CONDITIONS[l].color }}>{CONDITIONS[l].label}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, ...caption }}>
        <span>↓ desce um degrau</span>
        <span>sobe um degrau ↑</span>
      </div>
    </Figure>
  );
}

// ── Passo 2: tamanho → ponto de partida ─────────────────────────────────────
export function SizeGraphic() {
  const heights = [6, 18, 32, 52];
  return (
    <Figure>
      <svg viewBox="0 0 320 96" width="100%" style={{ maxWidth: 400, display: "block" }} role="img" aria-label="Quanto maior a onda, mais alto o ponto de partida">
        <line x1="0" y1="72" x2="320" y2="72" stroke="var(--border-primary)" strokeWidth="1.5" />
        {heights.map((h, i) => {
          const x0 = 10 + i * 80, x1 = x0 + 60, xm = x0 + 34;
          const l = LEVELS[i];
          return (
            <g key={l}>
              <path d={`M ${x0} 72 C ${x0 + 18} 72, ${xm - 14} ${72 - h}, ${xm} ${72 - h} C ${xm + 10} ${72 - h}, ${x1 - 10} ${72 - h * 0.4}, ${x1} 72 Z`}
                fill={`var(--surface-${l}-gradient)`} stroke={SOLID[l]} strokeWidth="1.5" />
              <text x={x0 + 30} y="90" textAnchor="middle" fontSize="11" fontWeight="700" style={{ ...svgText, fill: CONDITIONS[l].color }}>
                {CONDITIONS[l].label}
              </text>
            </g>
          );
        })}
      </svg>
    </Figure>
  );
}

// ── Passo 3: período ────────────────────────────────────────────────────────
function wavePath(width, wavelength, amp, y0, jitter = 0) {
  let d = `M 0 ${y0}`;
  for (let x = 2; x <= width; x += 2) {
    const j = jitter ? Math.sin(x * 0.9) * jitter : 0;
    const y = y0 - Math.sin((x / wavelength) * Math.PI * 2) * amp + j;
    d += ` L ${x} ${y.toFixed(1)}`;
  }
  return d;
}

export function PeriodGraphic() {
  const panel = (title, sub, d, l) => (
    <div className="hiw-soft" style={{ padding: 12 }}>
      <svg viewBox="0 0 200 50" width="100%" aria-hidden="true">
        <path d={d} fill="none" stroke="var(--text-primary)" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      <div style={{ fontSize: 13, fontWeight: 700, marginTop: 6 }}>{title}</div>
      <div style={caption}>{sub} <span style={{ color: CONDITIONS[l].color, fontWeight: 700 }}>{l === "bom" ? "Marola vira Bom" : "Bom vira Marola"}</span></div>
    </div>
  );
  return (
    <Figure>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 8 }}>
        {panel("Período curto", "Ondas coladas e picadas, formadas pelo vento perto da praia.", wavePath(200, 18, 6, 26, 2.5), "marola")}
        {panel("Período longo", "Ondas espaçadas, em linhas, vindas de longe com força.", wavePath(200, 66, 14, 26), "bom")}
      </div>
    </Figure>
  );
}

// ── Passo 4: vento ──────────────────────────────────────────────────────────
function Arrow({ x1, y1, x2, y2 }) {
  const a = Math.atan2(y2 - y1, x2 - x1), s = 6;
  const p1 = `${x2 - s * Math.cos(a - 0.5)},${y2 - s * Math.sin(a - 0.5)}`;
  const p2 = `${x2 - s * Math.cos(a + 0.5)},${y2 - s * Math.sin(a + 0.5)}`;
  return (
    <g stroke="var(--text-primary)" strokeWidth="1.8" fill="var(--text-primary)">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polygon points={`${x2},${y2} ${p1} ${p2}`} />
    </g>
  );
}

export function WindGraphic() {
  // Onda viajando da esquerda (mar aberto) para a direita (praia).
  const clean = "M 20 70 C 45 70, 62 40, 82 40 C 92 40, 96 46, 92 52 C 100 58, 110 70, 124 70";
  const messy = "M 20 70 C 40 68, 52 56, 62 54 L 66 50 L 70 54 L 74 48 L 78 53 L 82 50 C 92 54, 108 68, 124 70";
  const panel = (title, effect, cond, wind, wave) => (
    <div className="hiw-soft" style={{ padding: 12 }}>
      <svg viewBox="0 0 160 92" width="100%" aria-hidden="true">
        <rect x="132" y="56" width="28" height="22" fill="var(--border-primary)" />
        <text x="146" y="90" textAnchor="middle" fontSize="9" style={svgText}>praia</text>
        <line x1="0" y1="70" x2="132" y2="70" stroke="var(--border-primary)" strokeWidth="1.5" />
        <path d={wave} fill="var(--surface-terciary)" stroke="var(--text-secondary)" strokeWidth="1.5" />
        <Arrow x1={26} y1={84} x2={60} y2={84} />
        <text x="66" y="87" fontSize="9" style={svgText}>onda</text>
        {wind}
        <text x="8" y="14" fontSize="9" style={svgText}>vento</text>
      </svg>
      <div style={{ fontSize: 13, fontWeight: 700, marginTop: 4 }}>{title}</div>
      <div style={{ ...caption, color: CONDITIONS[cond]?.color ?? caption.color, fontWeight: cond ? 700 : 400 }}>{effect}</div>
    </div>
  );
  return (
    <Figure note="O Ondina compara a direção do vento com o lado pra onde a praia está virada.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 8 }}>
        {panel("Terral", "contra a onda: sobe um degrau", "bom", <Arrow x1={120} y1={24} x2={50} y2={24} />, clean)}
        {panel("Maral", "junto com a onda: desce um ou dois", "flat", <Arrow x1={40} y1={24} x2={110} y2={24} />, messy)}
        {panel("Lateral", "de lado: não mexe no veredito", null,
          <g><circle cx="80" cy="22" r="8" fill="none" stroke="var(--text-primary)" strokeWidth="1.8" /><circle cx="80" cy="22" r="2.5" fill="var(--text-primary)" /></g>,
          "M 20 70 C 45 70, 62 46, 82 46 C 98 46, 108 70, 124 70")}
      </div>
    </Figure>
  );
}

// ── Passo 5: direções boas e ruins (rosa dos ventos) ────────────────────────
const DIRS = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];

export function CompassGraphic({ beach = "Paiva", ideal = ["SE", "E"], bad = ["N", "NO"] }) {
  const cx = 90, cy = 90, r = 64;
  const pt = (deg, rad) => {
    const t = (deg * Math.PI) / 180;
    return [cx + rad * Math.sin(t), cy - rad * Math.cos(t)];
  };
  return (
    <Figure note={`Exemplo: o perfil do ${beach}. Ondulação vinda das fatias verdes sobe um degrau (se tiver período suficiente); das fatias riscadas, desce um.`}>
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label={`Direções boas e ruins para ${beach}`}>
          <defs>
            <pattern id="hiw-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="var(--text-secondary)" strokeWidth="1.5" />
            </pattern>
          </defs>
          {DIRS.map((d, i) => {
            const a = i * 45;
            const [x1, y1] = pt(a - 22.5, r);
            const [x2, y2] = pt(a + 22.5, r);
            const fill = ideal.includes(d) ? "var(--surface-bom-gradient)" : bad.includes(d) ? "url(#hiw-hatch)" : "var(--surface-terciary)";
            const stroke = ideal.includes(d) ? "var(--text-bom)" : "var(--border-primary)";
            const [lx, ly] = pt(a, r + 14);
            return (
              <g key={d}>
                <path d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`} fill={fill} stroke={stroke} strokeWidth="1.2" />
                <text x={lx} y={ly + 4} textAnchor="middle" fontSize="11" fontWeight="700"
                  style={{ ...svgText, fill: ideal.includes(d) ? "var(--text-bom)" : "var(--text-secondary)" }}>{d}</text>
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r="20" fill="var(--surface-primary)" stroke="var(--border-primary)" />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10" fontWeight="700" style={{ ...svgText, fill: "var(--text-primary)" }}>{beach}</text>
        </svg>
        <div style={{ display: "grid", gap: 8, fontSize: 13 }}>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ width: 16, height: 16, borderRadius: 3, background: "var(--surface-bom-gradient)", border: "1px solid var(--text-bom)" }} /> entra bem: sobe um degrau
          </span>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <svg width="16" height="16"><rect width="16" height="16" rx="3" fill="url(#hiw-hatch)" stroke="var(--border-primary)" /></svg> não chega: desce um degrau
          </span>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ width: 16, height: 16, borderRadius: 3, background: "var(--surface-terciary)", border: "1px solid var(--border-primary)" }} /> neutro
          </span>
        </div>
      </div>
    </Figure>
  );
}

// ── Passo 6: fases da maré ──────────────────────────────────────────────────
export function TidePhasesGraphic() {
  const top = 10, bottom = 100, h = bottom - top;
  const yCheia = top + h * 0.25, ySeca = top + h * 0.75;
  let d = "";
  for (let x = 0; x <= 540; x += 3) {
    const y = top + h / 2 - Math.cos((x / 540) * Math.PI * 4) * (h / 2 - 2);
    d += `${x === 0 ? "M" : " L"} ${x + 50} ${y.toFixed(1)}`;
  }
  return (
    <Figure note="A fase é sempre relativa ao próprio dia: a maior maré do dia é o topo e a menor é o fundo. Cada praia diz quais fases ela gosta e quais atrapalham.">
      <svg viewBox="0 0 600 110" width="100%" role="img" aria-label="Fases da maré: cheia, meia e seca">
        <rect x="50" y={top} width="550" height={yCheia - top} fill="var(--surface-terciary)" />
        <rect x="50" y={ySeca} width="550" height={bottom - ySeca} fill="var(--surface-terciary)" />
        <line x1="50" y1={yCheia} x2="600" y2={yCheia} stroke="var(--border-primary)" strokeDasharray="3 3" />
        <line x1="50" y1={ySeca} x2="600" y2={ySeca} stroke="var(--border-primary)" strokeDasharray="3 3" />
        <path d={d} fill="none" stroke="var(--text-primary)" strokeWidth="1.8" />
        <text x="0" y={(top + yCheia) / 2 + 4} fontSize="11" fontWeight="700" style={svgText}>cheia</text>
        <text x="0" y={(yCheia + ySeca) / 2 + 4} fontSize="11" fontWeight="700" style={svgText}>meia</text>
        <text x="0" y={(ySeca + bottom) / 2 + 4} fontSize="11" fontWeight="700" style={svgText}>seca</text>
      </svg>
    </Figure>
  );
}

// ── Exemplo: manhã e tarde no Paiva ─────────────────────────────────────────
const WALK = {
  "Manhã": [
    ["Tamanho", "pequena", "marola"],
    ["Período", "longo: sobe", "bom"],
    ["Vento", "terral, mas já no teto", "bom"],
    ["Praia", "sudeste: já no teto", "bom"],
    ["Maré", "meia: já no teto", "bom"],
  ],
  "Tarde": [
    ["Tamanho", "pequena", "marola"],
    ["Período", "longo: sobe", "bom"],
    ["Vento", "maral forte: desce dois", "flat"],
    ["Praia", "sudeste: sobe", "marola"],
    ["Maré", "cheia: desce", "flat"],
  ],
};

export function WalkthroughGraphic() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 8 }}>
      {Object.entries(WALK).map(([when, rows]) => {
        const final = rows[rows.length - 1][2];
        return (
          <div key={when} className="hiw-card" style={{ padding: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <span style={{ fontWeight: 700, fontSize: 15 }}>{when}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: CONDITIONS[final].color }}>= {CONDITIONS[final].label}</span>
            </div>
            <div style={{ display: "grid", gap: 8 }}>
              {rows.map(([step, note, cond]) => (
                <div key={step} style={{ display: "grid", gridTemplateColumns: "84px 1fr", gap: 8, alignItems: "center" }}>
                  <div style={{ lineHeight: 1.2 }}>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>{step}</div>
                    <div style={{ fontSize: 10, color: "var(--text-secondary)" }}>{note}</div>
                  </div>
                  <Ladder value={cond} height={22} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Passo 1: qual ondulação manda ───────────────────────────────────────────
export function SwellsGraphic() {
  const rows = [
    ["Ondulação de sudeste", "média, período longo", 100, true],
    ["Ondulação de leste", "pequena, período curto", 28, false],
  ];
  return (
    <Figure note="A barra é a energia de cada ondulação. A mais forte manda nas próximas perguntas.">
      <div style={{ display: "grid", gap: 10 }}>
        {rows.map(([name, sub, w, wins]) => (
          <div key={name}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{name} <span style={{ fontWeight: 400, color: "var(--text-secondary)" }}>· {sub}</span></span>
              {wins && <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 999, background: "var(--surface-secondary)", color: "var(--text-invert)", flexShrink: 0 }}>manda</span>}
            </div>
            <div style={{ height: 8, borderRadius: 999, background: "var(--surface-terciary)", marginTop: 6 }}>
              <div style={{ width: `${w}%`, height: "100%", borderRadius: 999, background: wins ? "var(--text-primary)" : "var(--text-secondary)" }} />
            </div>
          </div>
        ))}
      </div>
    </Figure>
  );
}
