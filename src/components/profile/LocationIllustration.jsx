// Mapinha fictício: terra à esquerda, mar à direita, praias na costa e um pin.
// P&B de propósito (cor é só do veredito). O pin pula de leve, exceto com reduced motion.
const COAST = "M150 0 C 130 30, 168 52, 150 80 S 128 128, 160 152 S 176 186, 168 200";

const BEACH_DOTS = [
  [146, 22], [150, 62], [138, 108], [158, 148], [174, 182],
];

export default function LocationIllustration({ width = 280 }) {
  return (
    <svg
      viewBox="0 0 280 200"
      width={width}
      style={{ maxWidth: "100%", height: "auto", display: "block" }}
      role="img"
      aria-label="Mapa com um pin marcando uma praia"
    >
      <style>{`
        @keyframes ondinaPinDrop { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes ondinaPinPulse { 0% { transform: scale(0.6); opacity: 0.5; } 100% { transform: scale(1.6); opacity: 0; } }
        .ondina-pin { animation: ondinaPinDrop 2.4s ease-in-out infinite; transform-box: fill-box; }
        .ondina-pulse { animation: ondinaPinPulse 2.4s ease-out infinite; transform-box: fill-box; transform-origin: center; }
        @media (prefers-reduced-motion: reduce) { .ondina-pin, .ondina-pulse { animation: none; } }
      `}</style>

      <defs>
        <clipPath id="ondina-map-clip">
          <rect x="0" y="0" width="280" height="200" rx="16" />
        </clipPath>
      </defs>

      <g clipPath="url(#ondina-map-clip)">
        {/* Mar */}
        <rect x="0" y="0" width="280" height="200" fill="var(--surface-terciary)" />
        {/* Terra */}
        <path d={`${COAST} L 0 200 L 0 0 Z`} fill="var(--surface-primary)" />

        {/* Ruas na terra */}
        <g stroke="var(--border-primary)" strokeWidth="6" fill="none" strokeLinecap="round">
          <path d="M-10 60 C 40 70, 80 50, 140 70" />
          <path d="M60 -10 C 70 60, 50 120, 80 210" />
          <path d="M-10 150 C 40 140, 90 160, 140 120" />
        </g>
        {/* Quadras */}
        <g fill="var(--border-primary)">
          <rect x="18" y="86" width="26" height="20" rx="4" />
          <rect x="88" y="90" width="22" height="26" rx="4" />
          <rect x="20" y="20" width="22" height="18" rx="4" />
          <rect x="92" y="164" width="24" height="18" rx="4" />
        </g>

        {/* Linha da costa */}
        <path d={COAST} fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" opacity="0.6" />

        {/* Ondas */}
        <g stroke="var(--text-secondary)" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.45">
          <path d="M200 34 q 8 -6 16 0 t 16 0" />
          <path d="M226 72 q 8 -6 16 0 t 16 0" />
          <path d="M196 112 q 8 -6 16 0 t 16 0" />
          <path d="M224 150 q 8 -6 16 0 t 16 0" />
          <path d="M204 184 q 8 -6 16 0 t 16 0" />
        </g>

        {/* Praias na costa */}
        <g fill="var(--surface-primary)" stroke="var(--text-secondary)" strokeWidth="1.5">
          {BEACH_DOTS.map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" />)}
        </g>

        {/* Pin na praia do meio */}
        <circle className="ondina-pulse" cx="138" cy="108" r="14" fill="var(--text-primary)" opacity="0.2" />
        <g className="ondina-pin">
          <path
            d="M138 108 C 138 108, 120 88, 120 76 A 18 18 0 1 1 156 76 C 156 88, 138 108, 138 108 Z"
            fill="var(--text-primary)"
          />
          <circle cx="138" cy="76" r="7" fill="var(--surface-primary)" />
        </g>
      </g>

      <rect x="0.75" y="0.75" width="278.5" height="198.5" rx="15.25" fill="none" stroke="var(--border-primary)" strokeWidth="1.5" />
    </svg>
  );
}
