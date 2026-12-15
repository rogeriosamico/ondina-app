# Ondina: comportamento de usuário

Documento vivo, atualizado pela skill `/ondina-insights` a partir do PostHog. Os números brutos de cada leitura ficam em [snapshots/](snapshots/). Aqui fica o que eles **significam** para o produto.

> Última leitura: **2026-12-14** ([snapshot](snapshots/2026-12-14.md)). Período: 30/11 → 14/12 (15 dias), comparado com os 15 dias anteriores. É a primeira leitura com pageview por rota e eventos próprios.

## Retrato atual

**Dados**
- **150 pessoas de fora em 15 dias**, 91% delas novas. O volume vem em picos: em 02/12 chegaram 59 pessoas novas, com tráfego do LinkedIn. Na última semana (08–14/12) foram 24, cerca de 3 por dia. Nos 15 dias anteriores, sem contar o pico de 25/11, tinham sido 47.
- **O time pesa:** 2 pessoas logadas, no PWA instalado, abriram o app em 15 e 13 dos 15 dias e somam 34% das sessões. A coorte de contas de teste do PostHog está vazia, então nenhum filtro as tira. Os números desta seção são só de quem é de fora.
- **Retorno segue baixo:** 11 de 150 (7%) voltaram em outro dia, e nenhuma pessoa de fora usou o app em 4 dias ou mais. Do pico de 02/12 voltaram 2 de 59. Dos que chegaram em outros dias da mesma semana, 7 de 59. Da coorte de 25/11, 6 de 384 apareceram de novo.
- **Menos gente abre praia:** 45% (68 de 150), contra 63% na leitura anterior. As sessões que não abrem praia duram 8 s (mediana) e 87% delas acabam sem nenhum clique. As que abrem duram 29 s, e 10 das 11 pessoas que voltaram tinham aberto uma praia.
- **Pernambuco é o maior público** (40 pessoas), seguido de São Paulo (34). As praias mais abertas acompanham: Paiva (12), Itapuama e Ribeira d'Ilhas (7 cada), Maracaípe e Porto de Galinhas (5 cada). Baía Formosa caiu de 68 para 4. Quem abre praia costuma ver uma só (55 de 67).
- **Na página da praia**, a aba **Semana** continua o clique mais comum (17 pessoas, contra 6 em Dia). O "Sobre a praia", que foi para o menu em 03/12, foi aberto por 1 pessoa de fora.
- **Na home**, a **busca** foi usada por 13 pessoas e os **filtros** por 8.
- **Conta quase não converte:** o One Tap do Google foi oferecido a 149 pessoas e 2 entraram por ele. O convite das favoritas vazias apareceu para 135 e teve 2 cliques. Ao todo, 3 pessoas de fora entraram na conta, 1 concluiu o onboarding e 1 ligou alerta.
- **Login no PWA estável:** nenhuma perda de sessão (`auth_session_lost`) em 15 dias, e 74 renovações de token.
- **A busca orgânica começou:** cerca de 5 pessoas vieram do Google, 2 delas direto em `/praia/itapuama`. Nenhuma visita veio de LLMs, e ninguém de fora abriu `/surf/*`, `/mare/*` ou `/como-funciona`.
- **Dispositivos:** 57% mobile (85 × 65), com iPhone/Safari na frente (60 pessoas).
- **Horário:** o maior bloco é à noite, das 19h às 23h (32% das sessões, pico às 22h). No fim de semana há 5 sessões por dia, contra 9 nos dias úteis.

**Leitura**
- O app continua dependendo de picos de divulgação, e quem chega por eles quase não volta. Quem chega fora dos picos volta mais, mas é pouca gente. Ainda não há uma fonte constante de pessoas novas.
- A home perde metade das visitas em segundos. Há três explicações possíveis: a lista já responde (a condição aparece no card), a pessoa não surfa (público do LinkedIn) ou algo atrapalha na chegada (o One Tap aparece para quase todos). Os dados não separam essas causas, mas os replays podem.
- Login, favoritas e alertas ainda não funcionam como gancho de retorno para quem é de fora. Quem tenta entrar consegue; o problema é que quase ninguém tenta.
- Baía Formosa no topo parecia efeito de posição, e os dados novos reforçam isso: as praias abertas agora acompanham onde as pessoas estão, com PE na frente.

## Hipóteses

Cada hipótese tem um status que muda conforme os dados: **aberta**, **reforçada**, **enfraquecida** ou **descartada**.

| # | Hipótese | Como medir | Status | Evidência (14/12; entre parênteses, a de 27/11) |
|---|----------|------------|--------|-----------|
| H1 | A maioria abre o app de manhã cedo, antes de decidir se vai surfar | sessões por hora (SP) | **enfraquecida** (mantém) | Das 05h às 07h saem só 11% das sessões de fora (12 de 111, sem 02/12). O maior bloco é 19–23h (32%), com pico às 22h. (27/11: 05–07h com 8%; pico às 12h.) |
| H2 | Pouca gente vai além de 1–2 praias: o usuário tem "sua praia" | praias distintas por usuário | **reforçada** (mantém) | 55 de 67 que abriram praia viram só uma. (27/11: 244 de 318.) |
| H3 | Usuários voltam várias vezes por semana (uso recorrente) | dias ativos por usuário | **enfraquecida** (mantém) | 7% das pessoas de fora voltaram em outro dia, e nenhuma em 4 dias ou mais. Só o time usa todo dia. (27/11: 95% vieram um dia só.) |
| H4 | O uso é majoritariamente mobile | `$device_type` | **reforçada** (sinal fraco) | 57% mobile (85 × 65), mesmo com o pico do LinkedIn puxando desktop. iPhone/Safari é o maior grupo (60). (27/11: 48% mobile.) |
| H5 | Login/cadastro é barreira: poucos chegam a usar favoritos | ofertas e convites de login → `one_tap_login`, `$identify` | **enfraquecida** (sinal fraco) | Quase ninguém tenta: o One Tap foi oferecido a 149 pessoas e 2 entraram; o convite das favoritas vazias teve 2 cliques em 135 exibições. Quem clicou entrou. O freio parece ser a falta de motivo para entrar, não o login. (27/11: 10 clicaram em favoritar e 7 em entrar.) |
| H6 | O fim de semana concentra o uso | sessões por dia da semana | **enfraquecida** (mantém) | No fim de semana houve 5 sessões por dia, contra 9 nos dias úteis (sem 02/12). (27/11: quinta era o dia mais forte.) |
| H7 | O usuário quer **planejar a semana**, não só ver hoje | cliques na aba Semana e em Próximo dia | **reforçada** | 17 pessoas clicaram em Semana, contra 6 em Dia. O pico de uso à noite combina com olhar a previsão do dia seguinte. (27/11: 131 × 57.) |
| H8 | Quem chega por pico de divulgação não volta; quem chega fora dos picos volta mais *(nova)* | retorno por coorte de chegada | aberta | Voltaram 2 de 59 do pico de 02/12 (3%) e 7 de 59 dos outros dias da mesma semana (12%). Do pico de 25/11, 6 de 384 (1,6%). |

## Sinais para decisão

1. **A home perde metade das visitas em 8 segundos.** Vimos 95 de 178 sessões de fora terminarem sem abrir praia, com mediana de 8 s e 87% sem nenhum clique. Quem abre praia fica 29 s e é quem volta (10 de 11). Isso sugere que a primeira tela não leva a pessoa até a praia dela: ou a lista já responde, ou não fisga, ou algo atrapalha na chegada, como o One Tap. Próximo passo: assistir a 10 replays de sessões mobile que ficaram só na home (replay ligado, retenção de 30 dias) antes de mexer na tela.
2. **Conta, favoritas e alertas ainda não trazem ninguém de volta.** Vimos 2 logins pelo One Tap em 149 ofertas, 2 cliques em 135 convites e 1 alerta ligado por alguém de fora, com retorno de 7%. Isso sugere que exigir conta para favoritar e criar alerta trava o gancho de retorno que a leitura anterior pedia. Próximo passo: decidir se favoritar passa a funcionar sem login (guardado no aparelho, com convite para a conta depois) e, no próximo post, usar UTM para medir quem volta.
3. **"Sobre a praia" quase não é aberto.** Vimos 1 pessoa de fora abri-lo em 15 dias (8 aberturas no total, de 2 pessoas), desde que ele foi para o menu em 03/12. Isso sugere que o conteúdo enriquecido em andamento vai alcançar pouca gente dentro do app enquanto ficar no menu. Próximo passo: decidir se ele existe para o Google (e segue no menu) ou para quem usa o app (e ganha um lugar visível na página da praia), e medir de novo.

## Decisões tomadas

Registrar aqui só o que foi decidido de fato, com data e o dado que motivou.

| Data | Decisão | Motivada por |
|------|---------|--------------|
| 2026-12-14 | O uso do time (Samico e Eldon) nunca entra na amostra. Os dois perfis foram marcados como internos no PostHog, e o app passa a marcar sozinho quem entra com uma conta do time, inclusive o aparelho depois de sair da conta. | As 2 pessoas de uso diário somavam 34% das sessões, e a coorte de contas de teste estava vazia. |

## Lacunas de tracking

- **Pageview em navegação SPA: resolvido.** O deploy foi em 27/11, e as páginas de praia já geram pageview (246 no período). Dados anteriores a 27/11 continuam subestimados: para eles, o alcance de páginas é medido por qualquer evento com o `$pathname` (autocapture, web vitals, pageleave).
- **Eventos próprios: resolvido em parte.** Há mais de 30 eventos em produção desde 30/11 (login, onboarding, alertas, filtros, galerias, compartilhamento). Ainda faltam: a **busca** (o que foi buscado e se achou), a **troca de dia e de semana** (ainda pelo `aria-label`), o **clique no card da lista principal** da home (só pelo autocapture) e se o **One Tap apareceu de fato** (`one_tap_prompted` registra o pedido; no Safari do iPhone ele pode nem aparecer).
- **`identify` após login: resolvido.** 4 pessoas foram identificadas no período.
- **Sem UTM:** o pico de 02/12 aparece quase todo como "direto", porque o navegador interno do LinkedIn não manda referrer. Usar UTM nos próximos posts.
- **Tráfego interno: resolvido em 14/12.** Os 2 perfis do time estão marcados com `$internal_or_test_user`, que define a coorte "Internal / Test users" (307233). O app marca sozinho quem entra com uma conta do time (`src/lib/internalUsers.js`) e mantém o aparelho marcado depois de sair da conta. Fica de fora só o uso do time num navegador onde nunca entrou na conta.

## Visitas vindas de LLMs (SEO fase 4)

Medir: sessões com `$referring_domain` em `chatgpt.com`, `chat.openai.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com`, `copilot.microsoft.com`. Insight no PostHog ainda não criado.

**Leitura de 14/12 (30/11 → 14/12):** nenhuma sessão veio de LLM. Do Google vieram cerca de 5 pessoas, 2 delas direto em `/praia/itapuama`.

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
| 2026-12-14 | 30/11 → 14/12 (15 dias) | 152, sendo 150 de fora (ant.: 425; 47 sem 25/11) | [2026-12-14](snapshots/2026-12-14.md) |
