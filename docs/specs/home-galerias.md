# Home em galerias: Favoritas, Vistas recentemente e Todas as praias

## Vocabulário

Uma ação (**Favoritar**, só pelo botão da página da praia) e uma lista (**Favoritas**). **Vistas recentemente** é a lembrança automática do que a pessoa abriu. Ver `docs/specs/content/terminology.md`.

Modelo mental: o app lembra o que você viu (Vistas recentemente) e você escolhe o que fica (Favoritas). Cada conceito tem uma galeria fixa na home; um não substitui o outro.

## Galerias (home, sem busca)

Todas as galerias têm o mesmo formato: título + lista vertical com o mesmo `BeachCard` de sempre (mesmo tamanho, espaçamento e informações).

| Ordem | Galeria | Conteúdo |
|---|---|---|
| 1 | **Favoritas** | As praias favoritadas, na ordem da home (distância com localização, senão condição). |
| 2 | **Vistas recentemente** | Últimas praias abertas (até 5, mais recente primeiro), **sem as que já são favoritas**. Some quando vazia. |
| 3 | **Todas as praias** | O catálogo completo, como sempre. |

- **Com busca digitada:** as galerias somem e fica só a lista de resultados.
- **Carregando:** skeletons da lista, como antes.

### Favoritas vazia

Banner (fundo preto, componente `Banner`) no lugar da lista:

- **Visitante:** "As praias que você favoritar aparecem aqui." / "Pra favoritar, entra ou cria sua conta. É grátis." / botão outline **"Entrar ou cadastrar"** (abre o login e volta para a home).
- **Logado sem favoritas:** "As praias que você favoritar aparecem aqui." / "Abre uma praia e toca em ♥ Favoritar." (sem botão).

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
