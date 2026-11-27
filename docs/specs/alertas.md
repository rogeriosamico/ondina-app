# Alerta "me avisa quando der Bom" (beta)

> Beta: só os e-mails em `VITE_ALERTS_BETA_EMAILS` (app) e `ALERTS_BETA_EMAILS` (API) veem o botão e recebem o e-mail.

## No app

- **Página da praia**, abaixo de "Favoritar praia": botão **"Me avisa quando der Bom"** (ícone de sino). Ligado, vira **"Alerta ligado"**. Apoio: "E-mail às 7pm quando o dia seguinte estiver Bom. Beta."
- **Visitante** (com `VITE_ALERTS_VISITOR_CTA=true`): vê o mesmo botão. O toque abre o convite "Te aviso quando der Bom" / "Entra ou cria sua conta grátis e a gente te manda um e-mail às 7pm sempre que o dia seguinte estiver Bom em {Praia}." / **"Entrar e ligar o alerta"**. Depois do login, o alerta liga sozinho (`pending_alerts` no navegador) com o toast "Alerta ligado em {Praia}. Te aviso quando der Bom."
  - Hoje fica ligado **só no localhost**: enquanto o envio for só do beta, ligar em produção prometeria um e-mail que não chega.
- Código: `src/components/AlertToggle.jsx`, `src/lib/alerts.js`; alertas pendentes aplicados no `AuthRedirectHandler` (`src/App.jsx`).

## Envio (ondina-api, branch `feat/alertas`)

- Todo dia às **19h de Brasília** (Vercel Cron, `0 22 * * *` UTC), `GET /alerts/run`.
- Se **amanhã** estiver **Bom** (Storm não conta) em praias com alerta, sai **um e-mail por pessoa** juntando essas praias, pelo Resend, de `alerta@ondina.surf`.
- E-mail no design system do app: título "Ondina", "Amanhã tá Bom", data, um card por praia (badge Bom, "Vai surfar!", melhor hora) e o botão **"Ver previsão completa"** para `https://www.ondina.surf/praia/{slug}?data={amanhã}` com `utm_source=alerta`.
- `last_sent_for` evita mandar o mesmo dia duas vezes.
- Teste manual: `GET /alerts/run` com `Authorization: Bearer $CRON_SECRET`; `dry=1` (não envia), `force=1` (reenvia), `date=YYYY-MM-DD`.

## Configuração

- **Supabase:** `supabase/migrations/002_alerts.sql` (tabela `alerts` com RLS).
- **Resend:** domínio `ondina.surf` verificado (DNS na Vercel).
- **API (`.env` e Vercel):** `CRON_SECRET`, `RESEND_API_KEY`, `ALERTS_BETA_EMAILS`, `ALERTS_FROM=Ondina <alerta@ondina.surf>`, `APP_URL=https://www.ondina.surf`; opcionais `POSTHOG_TOKEN`, `POSTHOG_HOST`.
- **App:** `VITE_ALERTS_BETA_EMAILS`, `VITE_ALERTS_VISITOR_CTA`.

## Métricas (PostHog)

| Evento | Propriedades | Lado |
|---|---|---|
| `alert_created` / `alert_removed` | `beach` | app |
| `login_intent_shown` / `_clicked` / `_dismissed` | `trigger: "alert"`, `beach` | app |
| `pending_alerts_saved` | `count`, `beaches` | app |
| `alert_email_sent` | `beaches_count`, `beaches`, `date` | API |

Visitas com `utm_source=alerta` mostram quem voltou pelo e-mail.
