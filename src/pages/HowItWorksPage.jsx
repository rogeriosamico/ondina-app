import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import HowItWorksContent from "@/components/HowItWorksContent";
import { HOW_TITLE, HOW_DESCRIPTION, HOW_URL } from "@/lib/about";

// Explica como o veredito é calculado. O único link no app está em /sobre.
export default function HowItWorksPage() {
  const navigate = useNavigate();

  useDocumentMeta({ title: HOW_TITLE, description: HOW_DESCRIPTION, canonical: HOW_URL });

  return (
    <>
      <div className="hiw-noprint" style={{ width: "100%", maxWidth: 680, margin: "0 auto" }}>
        <Header variant="beach" title="Como funciona" titleAs="p" onBack={() => navigate("/")} />
      </div>
      <HowItWorksContent />
    </>
  );
}
