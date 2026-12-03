import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import BeachAbout from "@/components/BeachAbout";
import BeachLinks from "@/components/BeachLinks";
import { Button } from "@/components/ui/button";

// <dialog> nativo, e não o ui/dialog (Radix): o conteúdo precisa estar no DOM mesmo
// fechado, para o Google ler o texto e os links.
export default function BeachInfoSheet({ beach, todayCond, open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!open || !el) return;
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="beach-info-title"
      // Esc: quem fecha é o histórico, para o "voltar" não ficar sobrando.
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      // Alguns navegadores fecham sozinhos num segundo Esc.
      onClose={(e) => { if (open && !e.currentTarget.open) onClose(); }}
      // Só o fundo escuro tem o próprio <dialog> como alvo.
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className="mt-auto mb-0 mx-auto w-full max-w-[680px] max-h-[85dvh] p-0 overflow-hidden open:flex flex-col rounded-t-[var(--radius-rounded)] bg-[var(--surface-primary)] text-[var(--text-primary)] backdrop:bg-black/80"
    >
      <div className="flex items-center justify-between gap-[var(--spacing-sm)] p-[var(--spacing-md)] border-b border-[var(--border-primary)] shrink-0">
        <h2 id="beach-info-title" className="text-token-title">{beach}</h2>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full h-[var(--touch-target)] w-[var(--touch-target)] shrink-0 [&_svg]:!size-[22px]"
          onClick={onClose}
          aria-label="Fechar"
        >
          <X />
        </Button>
      </div>
      <div className="overflow-y-auto overscroll-contain min-h-0 px-[var(--spacing-md)] pt-[var(--spacing-md)] pb-10">
        <BeachAbout beach={beach} todayCond={todayCond} />
        <BeachLinks beach={beach} />
      </div>
    </dialog>
  );
}
