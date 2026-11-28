// Galeria da home: título + fileira horizontal de cards (rola para o lado, com snap).
// A fileira vaza até a borda da tela para o último card aparecer cortado e sugerir a rolagem.
// Sem itens, mostra `empty` (se houver) ou não renderiza nada.
export default function BeachGallery({ title, items, renderItem, empty }) {
  if (!items.length && !empty) return null;

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-sm)" }}>
      <h2 className="text-token-body-bold" style={{ color: "var(--text-secondary)", margin: 0 }}>{title}</h2>
      {items.length ? (
        <div
          className="scrollbar-none"
          style={{
            display: "flex",
            gap: "var(--spacing-sm)",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollPaddingLeft: 16,
            margin: "0 -16px",
            padding: "0 16px 2px",
          }}
        >
          {items.map(renderItem)}
        </div>
      ) : (
        empty
      )}
    </section>
  );
}
