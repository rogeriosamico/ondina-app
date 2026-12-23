// Dado pessoal na tela (nome, e-mail). Quem usa o app vê normalmente; as ferramentas de análise, não:
// - ph-mask: nas gravações do PostHog, o texto vira asteriscos.
// - data-clarity-mask: o mesmo nas gravações do Microsoft Clarity.
// - ph-sensitive: nos eventos de clique do PostHog, o texto não é enviado.
// Campos de formulário não precisam: as duas já escondem o que é digitado.
// Fotos usam ph-no-capture, que troca o elemento por um bloco vazio (ver ProfileAvatar).
export default function Private({ children }) {
  return <span className="ph-mask ph-sensitive" data-clarity-mask="True">{children}</span>;
}
