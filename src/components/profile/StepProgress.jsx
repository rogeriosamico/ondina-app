// Barra de progresso em segmentos, neutra (P&B).
export default function StepProgress({ total, current }) {
  return (
    <div
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current + 1}
      aria-label={`Passo ${current + 1} de ${total}`}
      style={{ display: "flex", gap: "var(--spacing-xs)" }}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          style={{
            flex: 1,
            height: 4,
            borderRadius: 2,
            background: i <= current ? "var(--text-primary)" : "var(--border-primary)",
          }}
        />
      ))}
    </div>
  );
}
