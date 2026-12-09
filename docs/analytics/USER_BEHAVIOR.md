# Ondina: comportamento de usuário

Documento vivo, atualizado pela skill `/ondina-insights` a partir do PostHog. Os números brutos de cada leitura ficam em [snapshots/](snapshots/). Aqui fica o que eles **significam** para o produto.

> Última leitura: **2026-11-27** ([snapshot](snapshots/2026-11-27.md)). Período: 28/10 → 27/11, comparado com os 30 dias anteriores.

## Retrato atual

**Dados**
- **465 usuários** em 30 dias, contra 53 no período anterior. Quase tudo veio de um dia: **25/11, com 391 usuários**, com tráfego do LinkedIn (127 com referência explícita; boa parte dos 335 "diretos" deve ser o navegador interno do app). Fora do pico, a base é de **~2 a 8 usuários por dia**.
- **Retenção quase nula:** 95% dos usuários (513/539) vieram um único dia. Do pico, **8 de 384 voltaram** (2%). Há um núcleo de ~25 pessoas recorrentes, e 4 delas usaram o app em 8 ou mais dias.
- **63% chegam a abrir uma praia** (291 de 465). Quem abre costuma ver **uma só** (244 de 318).
- **Praias mais abertas por pessoas diferentes:** Baía Formosa (68) e Nazaré (45). **Mais usadas de forma recorrente:** Paiva (26 pessoas, 240 sessões) e Itapuama (14 pessoas, 103 sessões).
- **Na página da praia**, a aba **Semana** é o clique mais comum (131 usuários). A navegação dia a dia é intensa: 33 pessoas clicaram 602 vezes em "Próximo dia", e é ali que se concentram os rage clicks (12 usuários).
- **Dispositivos:** mobile ≈ desktop (225 × 239 usuários), puxado pelo público do LinkedIn em desktop.
- **Conta e favoritos:** quase sem uso. "Favoritar praia" teve 10 usuários, "Entrar" 7 e `/favoritos` 1.

**Leitura**
- O pico foi aquisição sem ativação recorrente: as pessoas olharam e não voltaram.
- Baía Formosa e Nazaré no topo devem ser efeito de **posição e curiosidade**. Baía Formosa é a primeira do catálogo quando o app não tem a localização do usuário, e Nazaré é a praia famosa. Isso não indica demanda real.
- O núcleo recorrente é de **Pernambuco** (Paiva, Itapuama, Intermares, Madeiro). Pode incluir o próprio time, já que o filtro de contas de teste quase não exclui nada em produção. Vale confirmar.

## Hipóteses

Cada hipótese tem um status que muda conforme os dados: **aberta**, **reforçada**, **enfraquecida** ou **descartada**.

| # | Hipótese | Como medir | Status | Evidência (2026-11-27) |
|---|----------|------------|--------|-----------|
| H1 | A maioria abre o app de manhã cedo, antes de decidir se vai surfar | sessões por hora (SP) | **enfraquecida** | 05–07h tem só 45 de 588 sessões fora do pico. A hora com mais sessões é 12h, seguida de 11h, 8h e 19h. O uso se espalha pelo dia. |
| H2 | Pouca gente vai além de 1–2 praias: o usuário tem "sua praia" | praias distintas por usuário | **reforçada** | 244 de 318 que abriram praia viram só 1. Os recorrentes voltam muito à mesma (Paiva: 240 sessões de 26 pessoas). |
| H3 | Usuários voltam várias vezes por semana (uso recorrente) | dias ativos por usuário | **enfraquecida** | 95% só um dia, e 2% da coorte do pico voltou. A recorrência existe só num núcleo de ~25 pessoas. |
| H4 | O uso é majoritariamente mobile | `$device_type` | **enfraquecida** (com ressalva) | 225 mobile × 239 desktop, distorcido pelo LinkedIn. Medir de novo sem o pico. |
| H5 | Login/cadastro é barreira: poucos chegam a usar favoritos | cliques em Favoritar/Entrar → `/favoritos` | aberta | Pouquíssimos tentam: 10 clicaram em favoritar e 7 em entrar. Ainda não dá para separar "barreira" de "não interessa". |
| H6 | O fim de semana concentra o uso | sessões por dia da semana | **enfraquecida** | Quinta é o dia com mais sessões (108). Sábado e domingo ficam na média (71 e 76). |
| H7 | O usuário quer **planejar a semana**, não só ver hoje *(nova)* | cliques na aba Semana e em Próximo dia | aberta (sinal forte) | 131 usuários clicaram em Semana, mais que em Dia (57). 33 avançaram dia a dia, em média 18 cliques cada. |

## Sinais para decisão

1. **O pico do LinkedIn não reteve.** Vimos 384 pessoas novas, das quais 8 voltaram, e só 10 favoritaram. Isso sugere que não existe um gancho para voltar: sem conta, nada lembra o usuário de abrir o app de novo. Próximo passo: decidir um mecanismo de retorno (favoritar sem login, instalar como PWA, alerta de "condição boa na sua praia") e, no próximo post, usar UTM para medir quem volta.
2. **A navegação dia a dia gera fricção.** "Próximo dia" e "Dia anterior" recebem 730 cliques e concentram os rage clicks (12 usuários). Isso sugere carregamento lento por dia, um limite da previsão que não fica claro, ou simplesmente muitos toques para ver vários dias. Próximo passo: assistir aos replays dessas sessões no PostHog (replay está ligado, retenção de 30 dias). Junto com H7, vale avaliar se a visão Semana deveria ser a principal.
3. **O tracking esconde a jornada.** Vimos que 598 de 633 pageviews são da home, e as praias só aparecem por métodos indiretos. Isso sugere que qualquer análise de funil hoje é aproximada. Próximo passo: ajuste de uma linha no `PostHogProvider` (`capture_pageview: 'history_change'`), mais eventos de favoritar e troca de dia. Baixo custo, e libera funis reais na próxima leitura.

## Decisões tomadas

Registrar aqui só o que foi decidido de fato, com data e o dado que motivou.

| Data | Decisão | Motivada por |
|------|---------|--------------|

## Lacunas de tracking

- **Pageview em navegação SPA (confirmado em 2026-11-27):** 598 de 633 pageviews vêm da `/`, e as praias quase não geram `$pageview`. **Corrigido no código em 2026-11-27** (`capture_pageview: 'history_change'` em `src/main.jsx`), valendo a partir do deploy. Dados anteriores continuam subestimados: para eles, o alcance de páginas é medido por qualquer evento com o `$pathname` (autocapture, web vitals, pageleave). Na próxima leitura, conferir que os pageviews de `/praia/*` passaram a aparecer e anotar a data do deploy aqui.
- **Sem eventos próprios:** favoritar, troca de dia/semana, filtro de data e TimeSlider só aparecem pelo texto ou `aria-label` do autocapture.
- **Sem `identify` após login:** não dá para ligar o comportamento anônimo ao usuário logado nem medir o cadastro.
- **Sem UTM:** o LinkedIn só aparece pelo referrer, e o navegador interno do app manda tráfego como "direto".
- **Tráfego interno:** o filtro de contas de teste (coorte 307233) não exclui quase nada em produção. Se o time usa o app em produção, os recorrentes de PE podem ser vocês.

## Visitas vindas de LLMs (SEO fase 4)

Medir: sessões com `$referring_domain` em `chatgpt.com`, `chat.openai.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com`, `copilot.microsoft.com`. Insight no PostHog ainda não criado.

Checagem mensal manual (o Ondina aparece? em que posição?):

| Data | Pergunta | ChatGPT | Claude | Perplexity | Gemini |
|---|---|---|---|---|---|
| 08/12/2026 (base) | qual o melhor app de previsão de ondas no Brasil? | não aparece | não testado | não aparece | não aparece |
| | previsão de surf em Itacaré hoje | | | | |
| | onde ver previsão de ondas em Ubatuba | | | | |

Quem apareceu em 08/12 (no que estava visível):
- **ChatGPT:** Surfline, Windy, Windguru, Surf-Forecast.
- **Perplexity:** Surfguru, Previsão de Ondas, Surfview, Broou.
- **Gemini:** Surfguru, Surfline, Windy, Surf-Forecast, Broou.

## Histórico de leituras

| Data | Período | Usuários | Snapshot |
|------|---------|----------|----------|
| 2026-11-27 | 28/10 → 27/11 | 465 (ant.: 53) | [2026-11-27](snapshots/2026-11-27.md) |
