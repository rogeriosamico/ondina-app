# Navegação contextual: convites de login por intenção e "Vistas por último"

## Por quê

Pedir conta antes de a pessoa ver valor é chato. Em vez de um modal na abertura, o app convida ao login **no momento em que ele resolve algo** (hipótese H2: a pessoa tem "sua praia") e **lembra antes de pedir conta**. O modal de login continua abrindo por "Entrar" no menu, pelo coração e pelos convites abaixo.

## Convites por intenção

| Gatilho | Onde | Texto | Ação |
|---|---|---|---|
| Abriu a mesma praia pela 2ª vez (visitante) | Topo da página da praia | "{Praia} de novo?" / "Salva ela pra abrir direto na home." | "Salvar" abre o login; × some por 14 dias naquela praia |
| Coração sem conta | Página da praia | `AuthGateModal` (já existia) | "Entrar ou cadastrar" abre o login |
| Praias vistas por último (visitante) | Home, abaixo de "Vistas por último" | "Salva essas praias na sua conta?" / "Elas viram suas favoritas e aparecem primeiro em qualquer celular. É grátis." | "Salvar" abre o login; × some por 14 dias |

- As praias pedidas ficam pendentes (`pending_favorites` no `localStorage`) e entram nas favoritas **logo depois do login** (`AuthRedirectHandler`). Isso substitui o antigo `authIntent` da página da praia.
- Componente do convite: `src/components/SaveInvite.jsx` (neutro, P&B, dispensável).

## Lembrar antes, salvar depois

- Cada visita a uma página de praia fica registrada no navegador: as 5 últimas em `recent_beaches` e a contagem por praia em `beach_views` (`src/lib/visitorMemory.js`).
- **Home:**
  - **Com favoritas:** "Suas praias" no topo e depois "Todas as praias".
  - **Sem favoritas:** "Vistas por último" no topo (visitante ou logado), depois "Todas as praias". Para visitante, o convite para salvar vem logo abaixo.
  - Com busca digitada, as seções somem e a lista vira o resultado único, como antes.
- Busca da home extraída para `src/lib/search.js` (mesma regra: ignora acento e aceita sigla de estado).

## Métricas (PostHog)

| Evento | Propriedades |
|---|---|
| `login_intent_shown` | `trigger` (repeat_visit / recents / heart), `beach` ou `count` |
| `login_intent_clicked` | `trigger`, `beach` ou `count` |
| `login_intent_dismissed` | `trigger`, `beach` |
| `pending_favorites_saved` | `count` |

O que acompanhar: taxa de `login_intent_clicked` sobre `login_intent_shown`, separada por `trigger`.
