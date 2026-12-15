// Visual da capa de carregamento (logo "Ondina", onda andando e "Carregando…"), só CSS.
// Usado em dois lugares, para parecerem a mesma coisa:
//   - scripts/prerender.js: a capa no HTML, enquanto o app baixa (#splash);
//   - src/components/PageLoading.jsx: entre páginas, enquanto o código de uma página baixa.
// Sem imports com "@/": o script do build roda no Node puro.
const WAVE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='12'%3E"
  + "%3Cpath d='M0 6Q8 0 16 6T32 6' fill='none' stroke='black' stroke-width='2'/%3E%3C/svg%3E\") 0 0/32px 12px repeat-x";

export function splashCss(sel) {
  return `${sel}{position:fixed;inset:0;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;`
    + `background:var(--surface-primary,#fff);color:var(--text-primary,#222);font-family:var(--font-family,system-ui,sans-serif)}`
    + `${sel}::before{content:"Ondina";font-size:32px;font-weight:700;line-height:1}`
    // Onda e texto só entram depois de 300ms: em conexão rápida, aparece só o logo.
    + `${sel} i{width:96px;height:12px;background:currentColor;-webkit-mask:${WAVE};mask:${WAVE};opacity:0;`
    + `animation:splash-in .2s linear .3s forwards,splash-wave .8s linear infinite}`
    + `${sel}::after{content:"Carregando…";font-size:14px;color:var(--text-secondary,#666);opacity:0;animation:splash-in .2s linear .3s forwards}`
    + `@keyframes splash-wave{to{-webkit-mask-position:32px 0;mask-position:32px 0}}`
    + `@keyframes splash-in{to{opacity:1}}`
    + `@media (prefers-reduced-motion:reduce){${sel} i{animation:splash-in .2s linear .3s forwards}}`;
}
