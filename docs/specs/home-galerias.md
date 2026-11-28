# Home em galerias: Favoritas, Vistas recentemente e Todas as praias

## Vocabulário

Uma ação (**Favoritar**, só pelo botão da página da praia) e uma lista (**Favoritas**). **Vistas recentemente** é a lembrança automática do que a pessoa abriu. Ver `docs/specs/content/terminology.md`.

Modelo mental: o app lembra o que você viu (Vistas recentemente) e você escolhe o que fica (Favoritas). Cada conceito tem uma galeria fixa na home; um não substitui o outro.

## Galerias (home, sem busca)

| Ordem | Galeria | Formato | Conteúdo |
|---|---|---|---|
| 1 | **Favoritas** | Carrossel horizontal de cards grandes | As praias favoritadas, na ordem da home (distância com localização, senão condição). |
| 2 | **Vistas recentemente** | Carrossel horizontal | Últimas praias abertas (até 5, mais recente primeiro), **sem as que já são favoritas**. Some quando vazia. |
| 3 | **Todas as praias** | Lista vertical (`BeachCard`) | O catálogo completo, como sempre. |

- **Cards das galerias:** o mesmo `BeachCard` da lista (nome, "estado, país" e badge), com largura fixa:
  - **Favoritas:** maior destaque da página, 300px de largura e 112px de altura mínima;
  - **Vistas recentemente:** 260px, tamanho normal.
  - Espaçamento interno igual em todos os cards (o do `BeachCard`, 16px); só largura e altura mudam.
- **Galeria** (`src/components/BeachGallery.jsx`): título + fileira com rolagem lateral e snap; a fileira vaza até a borda da tela para o último card aparecer cortado.
- **Desktop com mouse:** setas ‹ › ao lado do título rolam a fileira (o mouse comum não rola na horizontal). Só aparecem quando há mais cards do que cabem; a seta do lado sem mais conteúdo fica desabilitada. No toque e no trackpad, a rolagem é direta.
- **Com busca digitada:** as galerias somem e fica só a lista de resultados.
- **Carregando:** skeletons da lista, como antes.

### Favoritas vazia

Bloco com borda tracejada no lugar do carrossel:

- **Visitante:** "As praias que você favoritar aparecem aqui." / "Pra favoritar, entra ou cria sua conta. É grátis." / botão outline **"Entrar ou cadastrar"** (abre o login e volta para a home).
- **Logado sem favoritas:** "Abre uma praia e toca em ♥ Favoritar pra ela aparecer aqui." (sem botão).

## Favoritar

- **Só pelo botão "Favoritar praia"** da página da praia. Nenhum outro CTA de favoritar no app (o convite em lote e o card da 2ª visita saíram).
- **Sem conta:** o botão abre o `AuthGateModal` ("Pra favoritar, entra ou cria sua conta. É grátis."); a praia entra nas favoritas logo depois do login (`pending_favorites`, aplicado no `AuthRedirectHandler`).
- **2ª abertura da mesma praia** (`FAVORITE_INVITE_MIN_VIEWS` em `src/lib/visitorMemory.js`): texto de apoio embaixo do botão, sem botão novo: "Abriu {Praia} de novo? Favorita pra ela aparecer em Favoritas, na home." Some quando a praia é favoritada.

## Memória no navegador (`src/lib/visitorMemory.js`)

- `recent_beaches`: as 5 últimas praias abertas.
- `beach_views`: quantas vezes cada praia foi aberta.
- `pending_favorites`: praias que o visitante tentou favoritar antes do login.

## Métricas (PostHog)

| Evento | Propriedades |
|---|---|
| `gallery_beach_opened` | `gallery` (favoritas / recentes), `beach` |
| `login_intent_shown` | `trigger` (favorites_empty / repeat_visit / heart), `beach`, `logged_in` |
| `login_intent_clicked` | `trigger` (favorites_empty / heart), `beach` |
| `pending_favorites_saved` | `count` |

O que acompanhar: quantos visitantes entram pela galeria vazia (`favorites_empty`) contra o coração (`heart`), e qual galeria leva mais gente às praias.
