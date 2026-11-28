import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

// Banner de convite (ex.: "Complete seu perfil"). Regra (docs/Design.md › Banner):
// fundo preto (--surface-secondary) e texto claro, para chamar atenção sem usar cor
// de condição. Um CTA claro e, opcionalmente, um × para dispensar.
export default function Banner({ title, description, ctaLabel, onAction, onDismiss, style }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "var(--spacing-sm)",
        background: "var(--surface-secondary)",
        color: "var(--text-invert)",
        borderRadius: "var(--radius-minimal)",
        padding: "var(--spacing-md)",
        ...style,
      }}
    >
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "var(--spacing-xs)" }}>
        <span className="text-token-body-bold">{title}</span>
        {description && (
          <span className="text-token-body" style={{ opacity: 0.8 }}>{description}</span>
        )}
        {ctaLabel && (
          <Button
            variant="secondary"
            className="self-start mt-[var(--spacing-sm)] text-[var(--text-primary)]"
            onClick={onAction}
          >
            {ctaLabel}
          </Button>
        )}
      </div>
      {onDismiss && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onDismiss}
          aria-label="Dispensar"
          className="h-[var(--touch-target)] w-[var(--touch-target)] -mt-[var(--spacing-sm)] -mr-[var(--spacing-sm)] text-[var(--text-invert)] hover:bg-white/10 hover:text-[var(--text-invert)]"
        >
          <X size={18} />
        </Button>
      )}
    </div>
  );
}
