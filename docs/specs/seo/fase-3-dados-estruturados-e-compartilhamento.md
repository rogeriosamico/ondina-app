# Fase 3: Dados estruturados e compartilhamento

> Contexto geral em [README.md](README.md). **Depende da fase 1.** O FAQ e o breadcrumb em JSON-LD dependem do item 2.1/2.2 da fase 2, então, se a fase 2 ainda não estiver pronta, esses dois ficam para depois.

## Objetivo
1. Ajudar o Google a entender *o que* cada página é, para que ela vire resultado rico e seja reconhecida como entidade.
2. Fazer o link do Ondina ficar bonito e clicável quando circula no WhatsApp, que é o canal real de distribuição entre surfistas.

## Itens

### 3.1 JSON-LD
Injetado pelo `prerender.js` (HTML estático) e mantido no runtime pelo hook de meta.

- **Home:**
  - `WebSite` com `name`, `url` e `inLanguage: pt-BR`.
  - `Organization` com `name`, `url`, `logo` e `sameAs` (Instagram e outros perfis).
  - `WebApplication` com `applicationCategory: WeatherApplication`, `operatingSystem: Web, Android, iOS` e `offers` com price 0 em BRL.
- **Praia:**
  - `Beach` com `name`, `geo` (lat, lng de `BEACHES_META`) e `address` (`addressLocality` = cidade, `addressRegion` = UF, `addressCountry`).
  - `BreadcrumbList` (fase 2.2).
  - `FAQPage` (fase 2.1).
  - `dateModified` = data do build.
- **Hubs (fase 2):** `CollectionPage` + `ItemList` das praias.

### 3.2 OG image dinâmica por praia
- Rota na Vercel (`api/og/[slug]` com `@vercel/og`), gerando 1200×630 no visual P&B do app: nome da praia, cidade e o veredito de hoje ("Hoje: Bom · 1,2 m"). Seguir `docs/Design.md`.
- `og:image` de cada praia aponta para ela, com cache de ~6 h.
- Fallback: o `og-image.png` atual.

### 3.3 Compartilhar previsão
- Botão de compartilhar na página da praia: Web Share API no mobile e copiar link no desktop.
- A URL compartilhada é a canônica, sem `?data=`. Adicionar `utm_source=share` só se não atrapalhar o canonical.
- Já existe uma feature de compartilhamento (tasks antigas "Compartilhar com amigos" e "Melhorar compartilhamento"). **Reusar** e só garantir URL canônica + OG dinâmica.
- Evento no PostHog `beach_shared`, se ainda não existir.

## Arquivos afetados
- `scripts/prerender.js`
- hook de meta
- `index.html`
- `api/og/[slug].jsx` (novo; conferir se o projeto Vite na Vercel aceita Functions na pasta `api/`, senão colocar no `ondina-api`)
- componente de compartilhamento existente

## Critério de pronto / verificação
- [ ] O [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results) valida home e praia sem erros.
- [ ] O Schema validator (validator.schema.org) não mostra warnings críticos.
- [ ] Colar o link de uma praia no WhatsApp mostra a imagem com nome e veredito do dia.
- [ ] Os debuggers do Facebook e do LinkedIn mostram a OG certa.
- [ ] O compartilhamento no mobile abre a share sheet nativa.
