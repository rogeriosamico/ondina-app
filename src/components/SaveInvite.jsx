import { X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

// Convite discreto para favoritar praias (leva ao login quando preciso). Neutro (P&B), dispensável.
// Vocabulário: a ação é sempre "Favoritar" e a lista é "Favoritas" (docs/specs/content/terminology.md).
export default function SaveInvite({ title, description, ctaLabel = "Favoritar", onSave, onDismiss, style }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "var(--spacing-sm)",
        border: "1px solid var(--border-primary)",
        borderRadius: "var(--radius-minimal)",
        padding: "var(--spacing-md)",
        background: "var(--surface-primary)",
        ...style,
      }}
    >
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
        <span className="text-token-body-bold" style={{ color: "var(--text-primary)" }}>{title}</span>
        {description && (
          <span className="text-token-body" style={{ color: "var(--text-secondary)" }}>{description}</span>
        )}
        <Button variant="outline" className="self-start mt-[var(--spacing-sm)] text-[var(--text-primary)]" onClick={onSave}>
          <Heart size={16} aria-hidden="true" />
          {ctaLabel}
        </Button>
      </div>
      {onDismiss && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onDismiss}
          aria-label="Dispensar"
          className="h-[var(--touch-target)] w-[var(--touch-target)] -mt-[var(--spacing-sm)] -mr-[var(--spacing-sm)]"
        >
          <X size={18} />
        </Button>
      )}
    </div>
  );
}
