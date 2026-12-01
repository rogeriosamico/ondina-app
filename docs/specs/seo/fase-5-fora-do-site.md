# Fase 5: Fora do site (autoridade e distribuição)

> Contexto geral em [README.md](README.md). **Depende da fase 1.** O widget fica melhor depois da fase 3 (OG e dados).

## Objetivo
Conquistar links e menções de outros sites. É o que separa ranquear na cauda longa de ranquear em "previsão de ondas" e "surf forecast". Também é o que faz LLMs recomendarem o app. Tudo por meios legítimos: comprar links, usar PBN ou spam dá penalização (ver README).

## Itens

### 5.1 Widget embeddable gratuito (o principal)
- `/embed/{slug}`: um card leve "Previsão de hoje em {Praia}" (veredito, altura, vento, maré), para usar em `<iframe>`.
- Leva um link fixo **"Previsão por Ondina"** para `/praia/{slug}`, com `rel` normal (dofollow).
- Página `/widget` com um gerador: escolhe a praia e copia o código.
- Público:
  - escolas de surf;
  - pousadas e hotéis de praia;
  - surf shops;
  - blogs e portais locais de cidade litorânea.
- Cada site que embute vira um backlink **relevante e geolocalizado**, exatamente o tipo de link que mais pesa.
- `/embed/*` leva `noindex` (o que tem que ranquear é a página da praia, não o widget).
- Evento PostHog `widget_view` com o domínio de origem, pra saber quem está usando.

### 5.2 Google Play via TWA
- Empacotar o PWA como Trusted Web Activity (PWABuilder ou Bubblewrap). A conta de dev custa US$ 25.
- A busca dentro da Play Store ("previsão de ondas", "surf forecast", "tábua de maré") é um canal à parte, com menos concorrência.
- A ficha da loja, a página do app e o link de volta pro site também viram sinal de entidade.
- Pré-requisito: `public/.well-known/assetlinks.json`.
- App Store (iOS): precisa de um wrapper nativo. Avaliar depois.

### 5.3 Diretórios e listas
- **Product Hunt** (lançamento coordenado), **AlternativeTo** (como alternativa a Surfline, Windguru, Waves e surf-forecast).
- Diretórios de apps BR e listas de "apps para surfistas".
- Pedir inclusão em posts "melhores apps de previsão de ondas" de blogs de surf e viagem (outreach por e-mail).
- Em todo lugar, a mesma frase canônica da fase 4.

### 5.4 Comunidades
- Participar de verdade em r/surfing, r/brasil e grupos e fóruns de surf, e linkar quando responder a pergunta de alguém ("onde vejo previsão de X?").
- Parcerias com perfis de surf locais no Instagram: link da bio para a praia deles, ou stories com a OG dinâmica da fase 3.

### 5.5 Conteúdo sazonal
- Páginas ou posts pontuais que atraem link e imprensa:
  - "Melhores praias pra surfar no verão 2027";
  - "Swell do fim de semana: onde vai ter onda";
  - "As 10 praias com mais dias bons em 2026", feito com nossos próprios dados, o que dá um ângulo original pra imprensa.
- Avaliar se vale ter uma seção `/blog` ou páginas soltas.

## Arquivos afetados
- `src/pages/EmbedPage.jsx` (novo)
- `src/pages/WidgetPage.jsx` (novo)
- `src/App.jsx`
- `vercel.json` (headers que permitem iframe em `/embed/*`)
- `public/.well-known/assetlinks.json`
- O resto é trabalho manual e de outreach, com o meu apoio para textos e passo a passo.

## Critério de pronto / verificação
- [ ] O widget funciona num HTML de teste externo, com link para a praia, e é responsivo.
- [ ] O header `X-Frame-Options` / CSP libera iframe só em `/embed/*`.
- [ ] O app está publicado na Play Store e aparece ao buscar "Ondina previsão de ondas".
- [ ] O Ondina está listado em pelo menos Product Hunt e AlternativeTo.
- [ ] O relatório de links do GSC mostra domínios externos apontando para o site (acompanhar mês a mês).
