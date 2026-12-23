import { useLocation, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import PrivacyText from "@/components/PrivacyText";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { PRIVACY_TITLE, PRIVACY_DESCRIPTION, PRIVACY_URL, PRIVACY_HEADING } from "@/lib/privacy";

export default function PrivacyPage() {
  const navigate = useNavigate();
  const { key } = useLocation();
  useDocumentMeta({ title: PRIVACY_TITLE, description: PRIVACY_DESCRIPTION, canonical: PRIVACY_URL });

  // key "default" = primeira página aberta (link direto ou aba nova): não há para onde voltar.
  const goBack = () => (key === "default" ? navigate("/") : navigate(-1));

  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "0 0 80px" }}>
      <Header variant="beach" title="Privacidade" titleAs="p" onBack={goBack} />
      <div className="flex flex-col gap-[var(--spacing-md)] p-[var(--spacing-md)]">
        <h1 className="text-token-headline text-[var(--text-primary)]">{PRIVACY_HEADING}</h1>
        <PrivacyText />
      </div>
    </div>
  );
}
