# Alerta "me avisa quando der Bom"

> Aberto para todo mundo com conta (o beta só para o e-mail do dono foi removido em 2026-11-28).

## No app

- **Página da praia**, abaixo de "Favoritar praia": botão **"Me avisa quando der Bom"** (ícone de sino). Ligado, vira **"Alerta ligado"**. Apoio: "E-mail às 7pm quando o dia seguinte estiver **Bom**." (veredito em negrito no texto corrido)
- **Visitante:** vê o mesmo botão. O toque abre o convite "A gente te avisa quando der Bom" / "Entra ou cria sua conta grátis e a gente te manda um e-mail às 7pm sempre que o dia seguinte estiver Bom em {Praia}." / **"Entrar e ligar o alerta"**. Depois do login, o alerta liga sozinho (`pending_alerts` no navegador) com o toast "Alerta ligado em {Praia}. A gente te avisa quando der Bom."
- **Página `/alertas`** (menu › "Alertas"), no mesmo esquema da página Favoritas. Sem login, o item também aparece: abre o aviso "Pra ver seus alertas, entra ou cria sua conta. É grátis." e, depois do login, leva a `/alertas`.
  - lista todos os alertas da pessoa, ligados e desligados, na ordem em que foram criados;
  - cada linha: nome e "estado, país" (toque abre a praia), um **switch** para ligar/desligar e uma **lixeira** para excluir;
  - **desligar não tira da lista** (a linha fica apagada, com "· Desligado"), para a pessoa poder religar;
  - **excluir** tira da lista, com "Desfazer" no toast;
  - vazio: "Nenhum alerta ainda." / "Abre uma praia e toca em \"Me avisa quando der Bom\"."
- O botão da página da praia segue a mesma regra: desligar só desliga (o alerta continua em /alertas).
- Código: `src/pages/AlertsPage.jsx`, `src/components/AlertToggle.jsx`, `src/lib/alerts.js`, `src/components/ui/switch.jsx` (shadcn, P&B); alertas pendentes aplicados no `AuthRedirectHandler` (`src/App.jsx`).

## Envio (ondina-api, branch `feat/alertas`)

- Todo dia às **19h de Brasília** (Vercel Cron, `0 22 * * *` UTC), `GET /alerts/run`.
- Se **amanhã** estiver **Bom** (Storm não conta) em praias com alerta, sai **um e-mail por pessoa** juntando essas praias, pelo Resend, de `alerta@ondina.surf`.
- E-mail no design system do app: título "Ondina", "Amanhã tá Bom", data, um card por praia (badge Bom, "Vai surfar!", melhor hora) e o botão **"Ver previsão completa"** para `https://www.ondina.surf/praia/{slug}?data={amanhã}` com `utm_source=alerta`.
- `last_sent_for` evita mandar o mesmo dia duas vezes.
- Teste manual: `GET /alerts/run` com `Authorization: Bearer $CRON_SECRET`; `dry=1` (não envia), `force=1` (reenvia), `date=YYYY-MM-DD`.

## Configuração

- **Supabase:** `supabase/migrations/002_alerts.sql` (tabela `alerts` com RLS) e `003_alerts_enabled.sql` (coluna `enabled` + permissão de UPDATE). O job só envia alertas com `enabled = true`.
- **Resend:** domínio `ondina.surf` verificado (DNS na Vercel).
- **API (`.env` e Vercel):** `CRON_SECRET`, `RESEND_API_KEY`, `ALERTS_FROM=Ondina <alerta@ondina.surf>`, `APP_URL=https://www.ondina.surf`; opcionais `POSTHOG_TOKEN`, `POSTHOG_HOST`.
- **App:** nenhuma variável nova.

## Métricas (PostHog)

| Evento | Propriedades | Lado |
|---|---|---|
| `alert_enabled` / `alert_disabled` | `beach`, `from` (beach / alerts_page) | app |
| `alert_deleted` / `alert_delete_undone` | `beach` | app |
| `login_intent_shown` / `_clicked` / `_dismissed` | `trigger: "alert"`, `beach` | app |
| `pending_alerts_saved` | `count`, `beaches` | app |
| `alert_email_sent` | `beaches_count`, `beaches`, `date` | API |

Visitas com `utm_source=alerta` mostram quem voltou pelo e-mail.
