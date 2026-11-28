import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Galeria da home: título + fileira horizontal de cards (rola para o lado, com snap).
// A fileira vaza até a borda da tela para o último card aparecer cortado e sugerir a rolagem.
// No desktop com mouse (sem rolagem lateral), setas ‹ › ao lado do título rolam a fileira.
// Sem itens, mostra `empty` (se houver) ou não renderiza nada.
export default function BeachGallery({ title, items, renderItem, empty }) {
  const rowRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [hasMouse, setHasMouse] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );

  const update = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 1);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onChange = () => setHasMouse(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [items.length, update]);

  if (!items.length && !empty) return null;

  const scroll = (dir) => {
    const el = rowRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const showArrows = hasMouse && items.length > 0 && (canLeft || canRight);

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-sm)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 32 }}>
        <h2 className="text-token-body-bold" style={{ color: "var(--text-secondary)", margin: 0 }}>{title}</h2>
        {showArrows && (
          <div style={{ display: "flex", gap: "var(--spacing-xs)" }}>
            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => scroll(-1)} disabled={!canLeft} aria-label={`Voltar em ${title}`}>
              <ChevronLeft size={16} />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => scroll(1)} disabled={!canRight} aria-label={`Avançar em ${title}`}>
              <ChevronRight size={16} />
            </Button>
          </div>
        )}
      </div>
      {items.length ? (
        <div
          ref={rowRef}
          onScroll={update}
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
