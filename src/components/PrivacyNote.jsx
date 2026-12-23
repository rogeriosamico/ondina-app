import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import PrivacyText from "@/components/PrivacyText";
import { PRIVACY_HEADING } from "@/lib/privacy";

// Aviso de privacidade no login, no cadastro e na abertura do onboarding. O texto abre num
// modal, para a pessoa não perder o que já digitou. É um aviso, não um aceite: não usar
// "você concorda" aqui (isso é para termos de uso).
// lead: começo da frase, que termina em "política de privacidade".
export default function PrivacyNote({ lead = "Ao entrar ou criar conta, seus dados são usados como explica a", className = "mt-[var(--spacing-md)]" }) {
  return (
    <div className={className}>
      <p className="text-token-subtitle text-center" style={{ color: "var(--text-secondary)", margin: 0 }}>
        {lead}{" "}
        <Dialog>
          <DialogTrigger className="cursor-pointer border-0 bg-transparent p-0 underline">política de privacidade</DialogTrigger>
          <DialogContent
            className="flex max-h-[85dvh] max-w-[560px] flex-col gap-0 overflow-hidden p-0 outline-none"
            aria-describedby={undefined}
            // Foco no modal, e não no primeiro link: abre no começo do texto.
            onOpenAutoFocus={(e) => { e.preventDefault(); e.currentTarget.focus(); }}
          >
            <DialogTitle className="shrink-0 border-b border-[var(--border-primary)] p-[var(--spacing-md)] pr-12 text-left">
              {PRIVACY_HEADING}
            </DialogTitle>
            <div className="min-h-0 overflow-y-auto overscroll-contain p-[var(--spacing-md)]" tabIndex={0} role="region" aria-label={PRIVACY_HEADING}>
              <PrivacyText />
            </div>
            <div className="shrink-0 border-t border-[var(--border-primary)] p-[var(--spacing-md)]">
              <DialogClose asChild>
                <Button size="xl" className="w-full">Fechar</Button>
              </DialogClose>
            </div>
          </DialogContent>
        </Dialog>.
      </p>
    </div>
  );
}
