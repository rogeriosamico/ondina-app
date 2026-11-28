import { Badge } from "@/components/ui/badge";

// Card compacto das galerias da home (Favoritas, Vistas recentemente).
// Mesmo visual do BeachCard, em formato vertical; o badge é a única cor.
export default function BeachTile({ name, state, height, condition, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: 148,
        flexShrink: 0,
        scrollSnapAlign: "start",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "var(--spacing-xs)",
        padding: "var(--spacing-md)",
        // Mesmo acabamento do BeachCard (Card do shadcn): borda 1px, raio mínimo e sombra leve.
        border: "1px solid hsl(var(--border))",
        borderRadius: "var(--radius-minimal)",
        boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        background: "hsl(var(--card))",
        color: "var(--text-primary)",
        textAlign: "left",
        cursor: "pointer",
      }}
    >
      <span
        className="text-token-body-bold"
        style={{ width: "100%", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
        title={name}
      >
        {name}
      </span>
      <span className="text-token-subtitle" style={{ color: "var(--text-secondary)" }}>
        {state}{height != null ? ` · ${height}m` : ""}
      </span>
      {condition && (
        <Badge variant={condition} className="mt-[var(--spacing-xs)]">{label}</Badge>
      )}
    </button>
  );
}
