import { Check } from "lucide-react";

// Escolha única em cards de linha inteira. Seleção neutra (P&B): cor é só do veredito.
export default function OptionList({ options, value, onChange, label }) {
  return (
    <div role="radiogroup" aria-label={label} style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-sm)" }}>
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt.value)}
            className="text-token-body-bold"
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
            }}
          >
            {opt.label}
            {selected && <Check size={20} aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}
