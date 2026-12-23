# SEO do Ondina: visão geral

Objetivo: quem busca **"previsão de ondas"**, **"previsão de surf"** ou **"surf forecast"**, no Google, no Bing ou perguntando a um LLM (ChatGPT, Claude, Perplexity, Gemini, AI Overviews), tem que encontrar o Ondina.

O plano é executado **uma fase por vez**: ler a fase, executar, testar, subir pra prod e só então passar pra próxima. Cada arquivo de fase é autocontido.

Ticket-pai no Asana: "Melhorar seo do google" (projeto Ondina). Cada fase é uma subtarefa dele.

## Fases

| Fase | Arquivo | O que resolve | Status |
|---|---|---|---|
| 1 | [fase-1-fundacao-tecnica.md](fase-1-fundacao-tecnica.md) | O Google e os LLMs passam a *enxergar* as páginas | feita (01/12/2026) |
| 2 | [fase-2-paginas-programaticas.md](fase-2-paginas-programaticas.md) | Mais páginas que respondem buscas reais (estado, cidade, maré, FAQ) | links internos, "Sobre a praia", FAQ, páginas de estado, cidade e maré feitos |
| 3 | [fase-3-dados-estruturados-e-compartilhamento.md](fase-3-dados-estruturados-e-compartilhamento.md) | Resultado rico no Google + preview bonito no WhatsApp | feita (07/12/2026) |
| 4 | [fase-4-llms.md](fase-4-llms.md) | Ser citado e recomendado por LLMs | publicada (08/12/2026); pendentes: insight no PostHog, checagem nos LLMs, Wikidata |
| 5 | [fase-5-fora-do-site.md](fase-5-fora-do-site.md) | Autoridade: widget, backlinks, diretórios, comunidades | a fazer |

**Ordem:** 1 → 2 (hubs, FAQ, links internos) → 3 → 2 (maré) → 5. A fase 4 é contínua e depende da 1.

## Diagnóstico (dez/2026)

Hoje o Ondina é **invisível** para buscadores:

- É uma SPA Vite + React renderizada só no cliente. Todo URL devolve o mesmo `index.html` com `<title>Ondina</title>` e um `<div id="root">` vazio.
- O Google até roda JS, mas com atraso e sem garantia. GPTBot, ClaudeBot, PerplexityBot e companhia **não rodam JS**: pra eles, as 121 páginas `/praia/:slug` são idênticas e vazias.
- Faltam meta description, canonical, JSON-LD, robots.txt, sitemap.xml e llms.txt.
- A rota `*` e os slugs desconhecidos devolvem 200 com a home (soft 404).
- O domínio está inconsistente: as OG tags usam `ondina.surf`, a API de alertas usa `www.ondina.surf`.

**O que já ajuda:** um URL por praia (`/praia/:slug`), domínio próprio e dados ricos por praia (cidade, estado, coordenadas, swell, período e maré ideais em `ondina-api/data/beach-profiles.js`).

## Estratégia

- **Cauda longa primeiro.** "Surf forecast" puro é dominado por Surfline, surf-forecast.com, Windguru e Waves. O surf-forecast.com ganha a SERP com *uma página por pico*. A gente ganha deles no mesmo jogo, com pt-BR e um veredito claro: "previsão de ondas itacaré", "surf hoje maresias", "maré hoje ubatuba". A autoridade acumulada puxa os termos genéricos depois.
- **Marca:** "Ondina" também é um bairro e uma praia de Salvador. A busca só por "ondina" nunca vai ser nossa, então todo título leva o termo-alvo junto.
- **Prazo realista:**
  - Impressões no Search Console: 2–4 semanas depois da fase 1.
  - Cauda longa ranqueando: 1–3 meses.
  - Termos genéricos: 6–12 meses, e dependem de backlinks.

## O que NÃO fazer

- **Cloaking:** o HTML pré-renderizado tem que mostrar o mesmo conteúdo que o usuário vê.
- **Indexar `?data=`:** o canonical aponta sempre para a URL sem data, para não gerar milhares de páginas finas.
- **Comprar links, PBN, reviews falsas ou spam em fórum:** dá penalização manual.
- **Centenas de páginas idênticas com só o nome trocado:** é o que o Google pune como *scaled content abuse*. Cada página precisa de dados próprios.
- **Contar com o llms.txt:** dados públicos mostram impacto ~zero e o Google diz que não usa. É só um detalhe barato.
