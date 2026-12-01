# Fase 1: Fundação técnica

> Contexto geral e regras em [README.md](README.md). Esta fase não depende de nenhuma outra, e **todas as outras dependem dela**.

## Objetivo
Fazer cada URL do Ondina devolver HTML real, com título, descrição e texto próprios, sem depender de JS. Também avisar Google e Bing de que as páginas existem.

## Itens

### 1.1 Pré-render por praia no build
- Script novo `scripts/prerender.js`, rodado depois do `vite build`: `"build": "vite build && node scripts/prerender.js"`.
- Ele lê `BEACHES_META` / `SLUG_TO_BEACH` (`src/lib/constants.js`) e os nomes de estado em `src/lib/locations.js`.
- Para cada praia, parte do `dist/index.html` e grava `dist/praia/<slug>/index.html` com:
  - `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:*` e `twitter:*` próprios.
  - **Texto visível dentro de `#root`**, que o React substitui ao montar: um H1 "Previsão de ondas em {Praia}", a cidade e o estado, e o resumo da previsão de hoje e dos próximos dias (altura, vento, maré, veredito) buscado na API (`VITE_API_BASE`) no momento do build.
  - Se a API falhar no build, a página sai sem o bloco de previsão, mas com o resto. **O build não quebra.**
- A home (`dist/index.html`) também ganha title e description novos e uma lista de links `<a href="/praia/...">` para todas as praias dentro de `#root`. Essa lista é o que faz o crawler descobrir as 121 páginas.
- O conteúdo pré-renderizado tem que bater com o que o app mostra (nada de cloaking).

### 1.2 Atualização diária
- GitHub Action diária (~05:00 BRT) que chama um **Deploy Hook da Vercel**, no mesmo padrão de `ondina-api/.github/workflows/tides-sync.yml`.
- Resultado: o texto "hoje" e o `lastmod` do sitemap ficam sempre frescos.

### 1.3 Meta em runtime
- Hook `useDocumentMeta({ title, description, canonical })` em `src/lib/` ou `src/hooks/`.
- Usado em `BeachPage`, `HomeScreen` e nas páginas públicas, para que navegar dentro da SPA também atualize título e canonical.
- Já existe um precedente manual em `src/pages/HowItWorksPage.jsx:156-166`, que vira esse hook.

**Copy:** seguir `docs/specs/content/tone-of-voice.md`.
- Home: `Ondina — Previsão de ondas e surf hoje nas praias do Brasil`
- Praia: `Previsão de ondas em {Praia}, {UF} | Ondina` (máx. 60 caracteres; o formato com cidade e "hoje" passava de 70 e o Bing acusava "Title too long")
- Description da praia: `Vale cair hoje em {Praia}, {Cidade}? Ondas, vento e maré com veredito simples, atualizado todo dia.` (a cidade some se o nome da praia já a contém)
- Canonical sempre **sem** `?data=`.

### 1.4 Domínio único
- O canonical é `https://www.ondina.surf`, o mesmo de `ondina-api/services/alerts.js:10`.
- `ondina.surf` faz 301 para `www` (configurar em Vercel → Domains).
- Corrigir `og:url` e `og:image` em `index.html` para `www`.

### 1.5 robots.txt (`public/robots.txt`)
```
User-agent: *
Allow: /
Disallow: /login
Disallow: /register
Disallow: /forgot-password
Disallow: /reset-password
Disallow: /perfil
Disallow: /favoritos
Disallow: /alertas
Disallow: /bem-vindo
Disallow: /design-system

# LLMs e buscadores de IA: liberados de propósito
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
User-agent: Google-Extended
User-agent: Applebot-Extended
Allow: /

Sitemap: https://www.ondina.surf/sitemap.xml
```
(Ajustar para que os bots de IA também respeitem os Disallow de rotas privadas.)

### 1.6 sitemap.xml
- Gerado pelo mesmo `prerender.js` em `dist/sitemap.xml`, com a home e as 121 praias e `lastmod` = data do build.
- Na fase 2 ganha os hubs e as páginas de maré.

### 1.7 404 de verdade
- A rota `*` em `src/App.jsx` passa a renderizar uma página `NotFound` (com `noindex`) em vez da home.
- Slug desconhecido em `BeachPage` mostra NotFound em vez de redirecionar.
- Na Vercel, a rewrite da SPA só se aplica ao que não existe como arquivo. Rotas conhecidas da SPA continuam funcionando, e o resto devolve `404.html` com status 404.
- Atenção: as rotas privadas e de auth ainda precisam do fallback para o `index.html`. Listar essas rotas explicitamente no `vercel.json`.

### 1.8 Limpeza
- `noindex` no `/design-system`.
- Apagar `public/vite.svg`.
- Adicionar `favicon.ico`, porque alguns buscadores ainda o pedem.

### 1.9 Search Console, Bing e IndexNow (manual, feito pelo usuário com o meu passo a passo)
- **Google Search Console:** verificar o domínio por DNS e enviar o sitemap.
- **Bing Webmaster Tools:** importar do GSC e enviar o sitemap. Isso é importante porque o ChatGPT Search e o Copilot usam o índice do Bing.
- **IndexNow:** colocar o arquivo-chave em `public/`. O workflow diário faz ping com a lista de URLs depois do deploy.

## Arquivos afetados
- `index.html`
- `package.json`
- `vercel.json`
- `scripts/prerender.js` (novo)
- `public/robots.txt` (novo)
- `public/vite.svg` (apagar)
- `src/App.jsx`
- `src/pages/BeachPage.jsx`
- `src/pages/HomeScreen.jsx`
- `src/pages/HowItWorksPage.jsx`
- hook novo de meta
- `src/pages/NotFound.jsx` (novo)
- `.github/workflows/daily-deploy.yml` (novo)

## Critério de pronto / verificação

Concluída em 01/12/2026 (PRs #2 a #6). Sitemap com status Sucesso no Search Console, Bing com indexação pedida, Lighthouse SEO = 100.

- [x] `curl -s https://www.ondina.surf/praia/itacare` (sem JS) mostra o título da praia, a description, o canonical e o texto da previsão de hoje.
- [x] `curl -s https://www.ondina.surf/` mostra links `<a href="/praia/...">` para todas as praias.
- [x] `curl -I https://ondina.surf/praia/itacare` devolve 301 para `www`.
- [x] `curl -I https://www.ondina.surf/nao-existe` devolve 404.
- [x] `/robots.txt` e `/sitemap.xml` respondem, e o sitemap tem 122 URLs.
- [x] Navegar dentro do app (home → praia → home) troca o `document.title`.
- [x] Usuário logado continua chegando em `/favoritos`, `/perfil` etc. com refresh na página.
- [x] Lighthouse SEO = 100 numa página de praia.
- [x] A inspeção de URL no GSC mostra o HTML com o texto da praia, e o sitemap fica "Sucesso".
- [x] O workflow diário rodou uma vez com sucesso.
