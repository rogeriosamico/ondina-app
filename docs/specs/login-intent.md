# Navegação contextual: Favoritas, "Vistas recentemente" e convites para favoritar

## Vocabulário

Uma ação (**Favoritar**) e uma lista (**Favoritas**); "Vistas recentemente" é a lembrança automática. Ver `docs/specs/content/terminology.md`.

## Por quê

Pedir conta antes de a pessoa ver valor é chato. Em vez de um modal na abertura, o app convida ao login **no momento em que ele resolve algo** (hipótese H2: a pessoa tem "sua praia") e **lembra antes de pedir conta**. O modal de login continua abrindo por "Entrar" no menu, pelo coração e pelos convites abaixo.

## Convites por intenção

| Gatilho | Onde | Texto | Ação |
|---|---|---|---|
| Abriu a mesma praia pela 2ª vez (visitante) | Topo da página da praia | "{Praia} de novo?" / "Favorita ela pra abrir direto na home." | "♥ Favoritar" abre o login; × some por 14 dias naquela praia |
| Coração sem conta | Página da praia | `AuthGateModal`: "Pra favoritar, entra ou cria sua conta. É grátis." | "Entrar ou cadastrar" abre o login |
| Alguma praia vista recentemente foi aberta 2+ vezes (visitante) | Home, abaixo de "Vistas recentemente" | "Favorita essas praias?" / "Pra favoritar, entra ou cria sua conta. É grátis." | "♥ Favoritar todas" abre o login; × some por 14 dias |

- **Regra do gatilho:** nenhum convite aparece depois de uma abertura só. É preciso abrir a mesma praia pelo menos 2 vezes (`FAVORITE_INVITE_MIN_VIEWS` em `src/lib/visitorMemory.js`). A seção "Vistas recentemente" em si aparece desde a 1ª visita, porque não pede nada.
- As praias que o visitante pediu para favoritar ficam pendentes (`pending_favorites` no `localStorage`) e entram nas favoritas **logo depois do login** (`AuthRedirectHandler`). Isso substitui o antigo `authIntent` da página da praia.
- Componente do convite: `src/components/SaveInvite.jsx` (neutro, P&B, dispensável).

## Lembrar antes, favoritar depois

- Cada visita a uma página de praia fica registrada no navegador: as 5 últimas em `recent_beaches` e a contagem por praia em `beach_views` (`src/lib/visitorMemory.js`).
- **Home:**
  - **Com favoritas:** "Favoritas" no topo e depois "Todas as praias".
  - **Sem favoritas:** "Vistas recentemente" no topo (visitante ou logado), depois "Todas as praias". Para visitante, o convite para favoritar vem logo abaixo.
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
