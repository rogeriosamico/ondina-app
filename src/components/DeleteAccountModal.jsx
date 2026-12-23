import { useState } from "react";
import { usePostHog } from "@posthog/react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { deleteAccount, leaveDeletedAccount } from "@/lib/account";

export default function DeleteAccountModal({ open, onClose }) {
  const posthog = usePostHog();
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);

  const close = () => {
    if (deleting) return;
    setFailed(false);
    onClose();
  };

  const confirm = async () => {
    setFailed(false);
    setDeleting(true);
    try {
      await deleteAccount();
    } catch {
      setFailed(true);
      setDeleting(false);
      return;
    }
    // Segue travado: a página recarrega em seguida.
    leaveDeletedAccount(posthog);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) close(); }}>
      <DialogContent className="max-w-[380px] p-6 gap-0">
        <DialogHeader className="mb-6">
          <DialogTitle>Excluir sua conta?</DialogTitle>
          <DialogDescription className="mt-2">
            A gente apaga seu login, perfil, foto, favoritas, alertas e histórico de uso. Não dá pra desfazer.
          </DialogDescription>
        </DialogHeader>
        {failed && (
          <p role="alert" className="text-token-body mb-4" style={{ color: "var(--text-storm)" }}>
            Não deu pra excluir sua conta. Tenta de novo.
          </p>
        )}
        <div className="flex flex-col gap-2">
          {/* ph-no-capture: o clique não vira evento do id que está sendo apagado */}
          <Button variant="destructive" size="xl" className="w-full ph-no-capture" onClick={confirm} disabled={deleting}>
            {deleting ? "Excluindo…" : "Excluir conta"}
          </Button>
          <Button variant="outline" size="xl" className="w-full" onClick={close} disabled={deleting}>
            Cancelar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
