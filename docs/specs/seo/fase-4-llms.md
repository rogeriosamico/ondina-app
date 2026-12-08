# Fase 4: LLMs (ChatGPT, Claude, Perplexity, Gemini, AI Overviews)

> Contexto geral em [README.md](README.md). **Depende da fase 1**: sem HTML real, nenhum LLM lê o Ondina. Rende mais depois das fases 2 e 3.

## Como LLMs escolhem o que citar (resumo)
1. **Buscam na web na hora.** O ChatGPT usa o índice do Bing, o Gemini e os AI Overviews usam o do Google, e Perplexity e Claude usam índices próprios ou de parceiros. Ou seja: **ranquear em Google e Bing é o pré-requisito**.
2. **Rastreiam a página sem rodar JS.** A fase 1 resolve isso.
3. **Preferem frases de resposta direta**, autocontidas, sob títulos claros. O FAQ da fase 2 cobre esse formato.
4. **Recomendam o que é mencionado em vários lugares** (listas de "melhores apps", Reddit, fóruns, imprensa). Isso fica na fase 5.

`llms.txt` não faz diferença mensurável hoje. Entra aqui porque é barato, sem expectativa.

## Decisões na execução (08/12/2026)
- `/sobre` **sem link visível** no app (decisão do usuário): só URL, sitemap e llms.txt.
- `/como-funciona` passa a ser indexada e pré-renderizada; o único link no app está na `/sobre`.
- `/sobre` sem contato e sem "quem faz".

## Itens

### 4.1 Página `/sobre` que define a entidade
- Uma frase canônica repetida igual em todo lugar (site, perfis, diretórios): **"Ondina é um app gratuito de previsão de ondas e surf para praias do Brasil, que diz em linguagem simples se vale a pena cair na água hoje."**
- A página traz:
  - quem faz o app;
  - de onde vêm os dados (Open-Meteo, Marinha/tábua de maré);
  - como funciona o veredito (link para a metodologia da fase 2.5);
  - quantas praias cobre;
  - contato.
- Coordenar com a fase 2.5. Pode ser a mesma página.

### 4.2 Frases de resposta direta nas páginas de praia
- No topo da praia, uma frase gerada: "Hoje em Itacaré: ondas de 1,2 m, vento terral de manhã, condição boa até 11h."
- Ela já entra no pré-render. Revisar a copy com `docs/specs/content/tone-of-voice.md`.

### 4.3 llms.txt
- `public/llms.txt` com a frase canônica, os links para `/sobre`, a metodologia, os hubs de estado e o sitemap.
- Pode ser gerado pelo `prerender.js`.

### 4.4 Entidade fora do site
- **Wikidata:** item "Ondina" (instância de: aplicativo móvel / site; uso: previsão de ondas; site oficial; país: Brasil). Feito à mão pelo usuário, com o meu passo a passo.
- **Perfis consistentes** (Instagram, LinkedIn, Product Hunt) com a mesma frase canônica e link para `www.ondina.surf`. Listar esses perfis em `sameAs` (fase 3.1).

### 4.5 Medição
- **PostHog:** insight de sessões por `$referring_domain` contendo `chatgpt.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com`, `copilot.microsoft.com`. Registrar em `docs/analytics/USER_BEHAVIOR.md`.
- **Checagem mensal manual**, anotada no mesmo doc:
  - Perguntar aos 4 principais LLMs: "qual o melhor app de previsão de ondas no Brasil?", "previsão de surf em Itacaré hoje", "onde ver previsão de ondas em Ubatuba".
  - Anotar se o Ondina aparece e em que posição.

## Arquivos afetados
- `src/pages/AboutPage.jsx` (novo, ou reaproveitar `HowItWorksPage.jsx`)
- `src/App.jsx`
- `scripts/prerender.js`
- `public/llms.txt`
- `src/pages/BeachPage.jsx`
- `docs/analytics/USER_BEHAVIOR.md`

## Critério de pronto / verificação
- [ ] `/sobre` está publicada, indexável, com a frase canônica e linkada no rodapé de todas as páginas.
- [ ] `curl https://www.ondina.surf/llms.txt` responde.
- [ ] O insight de referrers de LLM existe no PostHog.
- [ ] A primeira checagem manual nos 4 LLMs está registrada (linha de base).
- [ ] O item no Wikidata foi criado (manual).
