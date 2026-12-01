import { useNavigate } from "react-router-dom";
import { Compass } from "lucide-react";
import Header from "@/components/Header";
import StateMessage from "@/components/StateMessage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { NOT_FOUND_TITLE } from "@/lib/seo";

// Rota inexistente ou praia que não existe. Na Vercel essas URLs já chegam com status 404
// (dist/404.html); aqui só fica o noindex para quem chega navegando dentro do app.
export default function NotFound() {
  const navigate = useNavigate();
  useDocumentMeta({ title: NOT_FOUND_TITLE, noindex: true });

  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "40px 16px 80px" }}>
      <Header variant="default" />
      <StateMessage
        icon={Compass}
        title="A gente não achou essa página."
        description="O endereço pode ter mudado. As praias estão todas na home."
        action={{ label: "Ver todas as praias", onClick: () => navigate("/") }}
      />
    </div>
  );
}
