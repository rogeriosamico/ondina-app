---
name: ondina-insights
description: Puxa dados de uso do Ondina no PostHog (via MCP), compara com a última leitura e atualiza docs/analytics/USER_BEHAVIOR.md + um snapshot datado. Use quando o usuário pedir "insights", "como estão os usuários", "puxa os dados do posthog", "/ondina-insights" ou antes de decidir prioridade de feature.
---

# Ondina — leitura de comportamento de usuário

Objetivo: transformar dados do PostHog em **conhecimento acumulado** para decisão de produto. Não é um relatório solto: cada rodada lê o que já se sabe, mede de novo, e atualiza o documento vivo.

Arquivos:
- `docs/analytics/USER_BEHAVIOR.md`: documento vivo (estado atual, hipóteses, decisões, lacunas de tracking). **Sempre ler primeiro.**
- `docs/analytics/snapshots/AAAA-MM-DD.md`: números brutos de cada rodada (nunca editar snapshots antigos).

## Passo a passo

1. **Contexto**: ler `USER_BEHAVIOR.md` e o snapshot mais recente. Período padrão = desde o último snapshot (ou 30 dias na primeira vez). Se o usuário pediu outro período, usar o dele.
2. **Ferramentas**: o MCP do PostHog expõe uma tool só, `mcp__posthog__exec`, com comandos estilo CLI (`learn`, `info`, `call execute-sql {...}`). Projeto: **Ondina, id 422570** (é o default). Comece com `learn posthog:querying-posthog-data`, depois `call read-data-schema {"query":{"kind":"events"}}` para ver quais eventos existem. Os SQLs abaixo rodam com `call execute-sql {"query": "..."}`. Se o MCP não estiver disponível, parar e dizer que precisa autenticar via `/mcp`.
3. **Rodar as queries** (seção abaixo). Ajustar `{desde}`/`{ate}`. Se uma query falhar por nome de coluna, inspecionar o schema e corrigir, não pular.
4. **Comparar** com o snapshot anterior: variação absoluta e %. Com menos de ~50 usuários no período, tratar tudo como sinal fraco e dizer isso.
5. **Escrever o snapshot** `docs/analytics/snapshots/{hoje}.md` com tabelas dos números.
6. **Atualizar `USER_BEHAVIOR.md`**:
   - "Retrato atual": reescrever com os números novos (curto, com o "vs. anterior").
   - "Hipóteses": para cada uma, marcar se o dado novo **reforça / enfraquece / não muda**, com o número que justifica. Adicionar hipóteses novas só quando houver padrão claro.
   - "Sinais para decisão": no máximo 3, cada um com *o que vimos → o que sugere → próximo passo* (ex.: virar task no Asana, mudar UI, instrumentar evento).
   - "Lacunas de tracking": atualizar o que não dá para responder com os dados atuais.
   - "Histórico de leituras": adicionar uma linha (data, período, usuários, link pro snapshot).
   - Não mexer em "Decisões tomadas" sem o usuário dizer o que decidiu.
7. **Responder no chat** com 3–5 linhas: principais mudanças + os sinais para decisão. Os detalhes vão para os arquivos.

## Regras

- **Sem PII** nos arquivos: nada de e-mail, nome, person_id, distinct_id ou IP. Só agregados.
- Filtrar tráfego interno/dev: excluir `$host` contendo `localhost`, `127.0.0.1` ou `vercel.app` de preview (se houver domínio de produção, usar só ele; descobrir na primeira query de hosts).
- Não inventar causa: separar **dado** (número) de **leitura** (interpretação).
- Não criar eventos/instrumentação no código sem o usuário pedir; registrar a sugestão em "Lacunas de tracking".
- Clarity não está conectado; não citar dados dele.

## Queries (HogQL)

Base de filtro (reusar em **todas**, inclusive em subqueries; domínio de produção confirmado em 2026-11-27):
```sql
timestamp >= toDateTime('{desde}') AND timestamp < toDateTime('{ate}')
AND properties.$host = 'www.ondina.surf'
AND coalesce(properties.$virt_traffic_type, 'Regular') != 'Bot'
AND person_id NOT IN COHORT 307233          -- time (Samico e Eldon): coorte "Internal / Test users"
AND coalesce(properties.internal_user, false) != true   -- aparelho do time, mesmo sem login
```

**Uso do time nunca entra na amostra.** A coorte 307233 é dinâmica pela propriedade de pessoa `$internal_or_test_user = true`. O app marca isso sozinho (`src/lib/internalUsers.js`): quem entra com uma conta do time marca a pessoa e o aparelho, e o aparelho continua marcado depois de sair da conta. Desde 14/12 os dois perfis do time estão marcados no PostHog. Se aparecer alguém com uso diário, logado e no PWA, que não esteja na coorte, perguntar ao usuário antes de concluir qualquer coisa. Conta nova do time: acrescentar o id do Supabase em `INTERNAL_USER_IDS`. Em typed queries, usar `filterTestAccounts: true`.

**Atenção (enquanto não corrigirem o pageview SPA):** `$pageview` só registra o primeiro carregamento. Para medir alcance de páginas e praias, use **qualquer evento** com o `$pathname`: `event IN ('$pageview','$autocapture','$web_vitals','$pageleave')`. Os cliques da página de praia se identificam melhor pelo `aria-label`: `extract(elements_chain, 'attr__aria-label="([^"]+)"')` (Próximo dia, Dia anterior, Voltar, Adicionar aos favoritos, Próxima semana…). Quando houver um pico de tráfego, calcule também a **coorte do pico** (quem teve o 1º evento naquele dia → quantos voltaram em dias seguintes) e analise horário e dia da semana **sem** o dia do pico.

1. **Hosts** (para validar o filtro na primeira vez):
`SELECT properties.$host h, count() FROM events WHERE {base} GROUP BY h ORDER BY 2 DESC`

2. **Volume diário**:
`SELECT toDate(timestamp) d, count(DISTINCT person_id) usuarios, count(DISTINCT properties.$session_id) sessoes, countIf(event = '$pageview') pageviews FROM events WHERE {base} GROUP BY d ORDER BY d`

3. **Totais do período**: usuários únicos, sessões, pageviews/sessão, usuários novos (primeiro evento dentro do período) vs. recorrentes.

4. **Páginas**: `SELECT properties.$pathname p, count() views, count(DISTINCT person_id) usuarios FROM events WHERE event = '$pageview' AND {base} GROUP BY p ORDER BY views DESC LIMIT 40`
   - Agrupar `/praia/:slug` em "praias" e listar o **top 15 praias** e as praias do catálogo que ninguém abriu (comparar com `src/lib/constants.js`).

5. **Jornada da sessão**: qual a 1ª página da sessão e % de sessões que chegam a abrir uma praia, a `/favoritos`, a `/como-funciona`, a `/register`.

6. **Conversão de conta**: sessões com `/register` ou `/login` → quantas terminam em `/favoritos` (proxy de cadastro + uso de favoritos).

7. **Retorno**: usuários com eventos em ≥2 dias distintos no período; distribuição de dias ativos (1, 2–3, 4–7, 8+). Para surf, retorno frequente = produto útil.

8. **Horário e dia**: pageviews por hora do dia (fuso America/Sao_Paulo: `toHour(toTimeZone(timestamp, 'America/Sao_Paulo'))`) e por dia da semana.

9. **Dispositivo e origem**: `properties.$device_type`, `properties.$os`, `properties.$referring_domain`, `properties.utm_source`.

10. **Cliques (autocapture)**: `SELECT properties.$el_text t, properties.$pathname p, count() FROM events WHERE event = '$autocapture' AND {base} AND t != '' GROUP BY t, p ORDER BY 3 DESC LIMIT 30`. Útil para ver o uso de filtros de data, time slider, favoritar.

11. **Rage clicks / erros**: contagem de `$rageclick` e `$exception` por página, se existirem.

Se alguma pergunta das hipóteses em `USER_BEHAVIOR.md` pedir uma query que não está aqui, escrever a query, rodar, e (se for útil de novo) adicioná-la a esta lista.
