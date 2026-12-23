// Dado pessoal na tela (nome, e-mail). Quem usa o app vê normalmente; o PostHog, não:
// - ph-mask: nas gravações de sessão, o texto vira asteriscos.
// - ph-sensitive: nos eventos de clique, o texto não é enviado.
// Campos de formulário não precisam: o PostHog já esconde o que é digitado.
// Fotos usam ph-no-capture, que troca o elemento por um bloco vazio (ver ProfileAvatar).
export default function Private({ children }) {
  return <span className="ph-mask ph-sensitive">{children}</span>;
}
