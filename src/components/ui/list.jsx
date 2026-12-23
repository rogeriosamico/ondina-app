import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Lista em cartão: linhas de 64px separadas por um traço. Regras de uso em docs/Design.md (Lista).

export function List({ className, ...props }) {
  return (
    <ul
      className={cn("m-0 list-none overflow-hidden rounded-[var(--radius-minimal)] border bg-card p-0 shadow-sm", className)}
      {...props}
    />
  );
}

const ROW = "flex min-h-16 w-full items-center gap-[var(--spacing-sm)] px-[var(--spacing-md)] py-[var(--spacing-sm)] text-left";
const INTERACTIVE = "cursor-pointer transition-colors hover:bg-[var(--surface-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring";

// Com onClick a linha é um botão, com hover e foco. Sem onClick é só leitura.
// label: texto pequeno em cima (o que é). title: o valor ou a ação.
// empty: title é um aviso de "sem valor" (cinza, sem negrito).
// action: texto à direita ("Editar"). chevron: a linha abre outra tela ou um modal.
// tone="danger": ação que apaga algo.
export function ListItem({ icon: Icon, label, title, empty = false, action, chevron = false, tone = "default", onClick }) {
  const Row = onClick ? "button" : "div";
  const color = tone === "danger" ? "text-[var(--text-storm)]" : "text-[var(--text-primary)]";
  return (
    <li className="border-t border-[var(--border-primary)] first:border-t-0">
      <Row {...(onClick ? { type: "button", onClick } : {})} className={cn(ROW, color, onClick && INTERACTIVE)}>
        {Icon && <Icon size={18} aria-hidden="true" className="shrink-0" />}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          {label && <span className="text-token-subtitle text-[var(--text-secondary)]">{label}</span>}
          <span
            // Cor em style: o cn() trata text-token-body e text-[cor] como a mesma coisa e descarta o tamanho.
            className={cn(empty ? "text-token-body" : "text-token-body-bold", onClick ? "truncate" : "break-words")}
            style={empty ? { color: "var(--text-secondary)" } : undefined}
          >
            {title}
          </span>
        </span>
        {action && <span className="text-token-body-bold">{action}</span>}
        {chevron && (
          <ChevronRight size={18} aria-hidden="true" className={cn("shrink-0", tone !== "danger" && "text-[var(--text-secondary)]")} />
        )}
      </Row>
    </li>
  );
}
