// "standalone" quando o Ondina roda como app instalado na tela de início; "browser" no navegador.
// No iPhone, o app instalado guarda dados separado do Safari: login feito num não vale no outro.
export function getDisplayMode() {
  if (typeof window === "undefined") return "browser";
  if (window.navigator.standalone === true) return "standalone";
  if (window.matchMedia?.("(display-mode: standalone)").matches) return "standalone";
  return "browser";
}

// App instalado na tela de início do iPhone/iPad. É o único caso em que o login por redirect
// pode voltar no Safari em vez do app (no Android o app instalado divide os dados com o Chrome).
export function isIosStandalone() {
  return typeof window !== "undefined" && window.navigator.standalone === true;
}
