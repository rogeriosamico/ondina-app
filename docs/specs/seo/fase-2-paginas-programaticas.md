# Fase 2: Páginas que respondem buscas reais

> Contexto geral em [README.md](README.md). **Depende da fase 1**: reusa o `scripts/prerender.js`, o hook de meta e o sitemap.

## Objetivo
Multiplicar as portas de entrada vindas do Google com páginas que respondem o que as pessoas digitam: "onde surfar hoje em Floripa", "previsão de ondas litoral norte SP", "tábua de maré Salvador hoje". Cada página precisa de dado próprio. Página só com o nome trocado é penalizada (ver README).

## Itens (na ordem sugerida)

### 2.1 Bloco "Sobre a praia" + FAQ na página da praia
- Texto gerado das regras de `ondina-api/data/beach-profiles.js` (`idealSwellDirs`, `minPeriod`, `badSwellDirs`, `idealTide`, `badTide`). Exemplo: "Funciona melhor com swell de SE e S, período acima de 10s, na maré média. Swell de NE não entra."
- O perfil precisa chegar ao app. Ou se exporta um JSON no build, ou a API ganha `GET /beach-profile/:slug`. Decidir na execução; a preferência é um JSON gerado no build.
- FAQ com 3–4 perguntas em pergunta→resposta direta:
  - "Qual a melhor maré pra surfar em {Praia}?"
  - "Que swell funciona em {Praia}?"
  - "Tem onda hoje em {Praia}?" (resposta com o veredito do dia)
- Formatar como acordeão discreto no fim da página, seguindo `docs/Design.md`. Entra também no HTML pré-renderizado.
- Enriquecimento manual (dez/2026): escopo é **todas as praias**, com as mais vistas primeiro. Dados em `src/data/beachNotes.js` (fundo, nível, perigos, crowd, época, curiosidade, foto), cada campo com fonte; sem fonte, o campo fica de fora. Mapa (botão para o Google Maps) e ícones de condição saem do `lat/lng` e do perfil. `npm run check:about` trava o build e mostra a cobertura; `npm run export:about-pdf` gera o PDF de conferência. Regra no passo 5b de "Como cadastrar uma nova praia" do `BEACHES.md`.

### 2.2 Links internos
- Página da praia: "Praias perto" (mesma cidade ou estado, até 3) + breadcrumb Brasil › Estado › Cidade › Praia, tudo com `<a href>` de verdade.
- Home: links para os hubs de estado.

**Decisão na execução (12/2026):** sem breadcrumb na página da praia (a trilha do resultado do Google fica para os dados estruturados da fase 3) e a home não muda. No fim da praia: "Praias perto" (3 por distância, mesmo país) e "Ver todas as praias de {Cidade/Estado}".

### 2.3 Hubs de estado e cidade
- Rotas `/surf/{estado}` (ex.: `/surf/bahia`) e `/surf/{estado}/{cidade}` (ex.: `/surf/sao-paulo/ubatuba`).
- A árvore de locais e os nomes por extenso já existem em `src/lib/locations.js` (linhas 8–37).
- Conteúdo:
  - H1 "Previsão de surf na Bahia hoje".
  - Lista das praias **ranqueadas pelo veredito do dia** (via `/forecast-all`).
  - Uma frase-resumo gerada: "Hoje 4 de 21 praias da Bahia estão boas, a melhor é Itacaré."
- Só criar hub de cidade quando ela tiver **2 praias ou mais**. Com 1 só, a página é fina demais.
- Pré-renderizadas e incluídas no sitemap.

### 2.4 Páginas de maré `/mare/{porto}`
- **Maior alavanca de tráfego:** "tábua de maré {cidade}" tem muito mais volume que surf no Brasil.
- Dados: o mesmo `/tide` da API (`taubinha.sqlite` + fallback Open-Meteo), com os portos do mapa `HARBORS` em `ondina-api`.
- Conteúdo:
  - Tábua de hoje e dos próximos 7 dias (horários e alturas de preamar e baixa-mar).
  - Uma frase "Próxima maré cheia: 14h32 (2,1 m)".
  - Links para as praias que usam aquele porto.
- Título: `Tábua de maré {Cidade} hoje — horários de maré cheia e baixa | Ondina`.
- É a página mais trabalhosa da fase, pode ir num PR separado.

**Decisão na execução (12/2026):** páginas por cidade (`/mare/{cidade}`), só onde o porto da tábua fica a até 60 km. No lugar da lista de praias, um card com a melhor praia do dia  e um botão principal para a cidade (ou para a praia, se a cidade só tem uma).

### 2.5 Página pública de metodologia
- Hoje `/como-funciona` está escondida com noindex e sem links.
- Decidir com o usuário se reabre essa página ou se cria `/sobre`.
- O conteúdo sai de `ALGORITHM.md`: como o veredito é calculado e de onde vêm os dados. Isso dá credibilidade (E-E-A-T), e LLMs usam essa página pra explicar o que é o Ondina.

### 2.6 (depois) Portugal em pt-PT/en
- As 6 praias de Portugal: avaliar `hreflang` e versão em inglês ("surf forecast {beach}").
- Fica fora do escopo desta fase, é só registro.

## Arquivos afetados
- `scripts/prerender.js`
- `src/App.jsx` (rotas novas)
- `src/pages/BeachPage.jsx`
- `src/pages/StateHubPage.jsx` e `CityHubPage.jsx` (novos)
- `src/pages/TidePage.jsx` (novo)
- `src/lib/locations.js`
- `ondina-api/data/beach-profiles.js` (exportação)
- possivelmente `ondina-api/routes/tide.js`

## Critério de pronto / verificação
- [ ] Toda página de praia tem "Sobre a praia", FAQ, breadcrumb e praias perto, no HTML sem JS.
- [ ] `/surf/bahia` lista as praias ordenadas pelo veredito de hoje, com texto-resumo.
- [ ] `/mare/salvador` mostra a tábua de 7 dias e links para as praias.
- [ ] O sitemap inclui hubs e marés. Nenhum hub tem menos de 2 praias.
- [ ] Nenhuma página nova devolve 200 para slug inválido.
- [ ] Mobile validado (a maioria do tráfego é mobile).
