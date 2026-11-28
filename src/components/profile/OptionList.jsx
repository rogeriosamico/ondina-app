import { Check } from "lucide-react";

// Cards de linha inteira. Seleção neutra (P&B): cor é só do veredito.
// - Escolha única: `value` + `onChange(value)`.
// - Várias: `multiple`, `values` (array) + `onChange(array)`. Opções em `exclusive`
//   (ex.: "Ainda não sei") desmarcam as outras, e vice-versa.
// - `scale`: mostra em cada card uma barra de segmentos preenchida até a posição da opção
//   (ex.: nível no surf, de Estreante a Expert). Mesma linguagem da "Força do swell", em P&B.
export default function OptionList({ options, value, values = [], multiple = false, exclusive = [], scale = false, onChange, label }) {
  const isSelected = (v) => (multiple ? values.includes(v) : v === value);
  // Com alguma escolha feita, as outras opções ficam mais claras para destacar a escolhida.
  const hasSelection = multiple ? values.length > 0 : value != null;

  const pick = (v) => {
    if (!multiple) return onChange(v);
    if (values.includes(v)) return onChange(values.filter((x) => x !== v));
    if (exclusive.includes(v)) return onChange([v]);
    return onChange([...values.filter((x) => !exclusive.includes(x)), v]);
  };

  return (
    <div role={multiple ? "group" : "radiogroup"} aria-label={label} style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-sm)" }}>
      {options.map((opt, index) => {
        const selected = isSelected(opt.value);
        const dimmed = hasSelection && !selected;
        return (
          <button
            key={opt.value}
            type="button"
            role={multiple ? "checkbox" : "radio"}
            aria-checked={selected}
            onClick={() => pick(opt.value)}
            className={dimmed ? "opacity-50 hover:opacity-100 focus-visible:opacity-100" : undefined}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              minHeight: 56,
              padding: "0 var(--spacing-md)",
              borderRadius: "var(--radius-minimal)",
              // 1px de borda + 1px de margem no estado normal = 2px do selecionado: o texto não pula.
              border: selected ? "2px solid var(--text-primary)" : "1px solid var(--border-primary)",
              margin: selected ? 0 : 1,
              background: "var(--surface-primary)",
              color: "var(--text-primary)",
              textAlign: "left",
              cursor: "pointer",
              transition: "opacity 150ms ease",
            }}
          >
            <span style={{ display: "flex", flexDirection: "column", gap: 2, padding: opt.description ? "var(--spacing-sm) 0" : 0 }}>
              {/* Mesmo tamanho do nome da praia no BeachCard: hierarquia clara sobre o apoio. */}
              <span className="text-headline font-token-bold">{opt.label}</span>
              {opt.description && (
                <span className="text-token-body" style={{ color: "var(--text-secondary)" }}>{opt.description}</span>
              )}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)", flexShrink: 0 }}>
              {scale && <LevelBar filled={index + 1} total={options.length} />}
              {selected && <Check size={20} aria-hidden="true" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// Barra de nível: `total` segmentos, os `filled` primeiros escuros. Decorativa (o nome já diz o nível).
function LevelBar({ filled, total }) {
  return (
    <span aria-hidden="true" style={{ display: "flex", gap: 3 }}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          style={{
            width: 6,
            height: 8,
            borderRadius: 999,
            background: i < filled ? "var(--text-primary)" : "var(--surface-terciary)",
          }}
        />
      ))}
    </span>
  );
}
