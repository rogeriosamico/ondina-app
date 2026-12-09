# Ondina — Project Context

Whenever working on this project, read the following files before doing anything else:

## Project docs

- [../BEACHES.md](../BEACHES.md) — list of beaches tracked by the app
- [README.md](README.md) — app overview and setup instructions
- [docs/Design.md](docs/Design.md) — design system reference
- [docs/claude-design-guide.md](docs/claude-design-guide.md) — design guidelines for Claude

## Praia nova ou perfil alterado

Antes de editar, ler a seção "Como cadastrar uma nova praia com perfil" do [../BEACHES.md](../BEACHES.md) e cumprir **todos** os passos para cada praia, mesmo em pedido curto: coordenada conferida, páginas de surf abertas (não só busca), **vento terral** (`offshoreDirs`), **tamanho da onda** (`heights`), ficha em `../ondina-api/docs/fichas-praias.md` com a origem de cada valor, `npm run check:beaches` sem erro na API e o bloco "Sobre a praia" em `src/data/beachNotes.js` (campos com fonte; `npm run check:about` sem erro). Praia sem isso não está cadastrada.

## Analytics

- [docs/analytics/USER_BEHAVIOR.md](docs/analytics/USER_BEHAVIOR.md) — o que sabemos do comportamento dos usuários (PostHog). Consultar antes de priorizar features; atualizar com `/ondina-insights`.

## Content specs

- [docs/specs/content/states-and-messages.md](docs/specs/content/states-and-messages.md) — UI states and copy
- [docs/specs/content/terminology.md](docs/specs/content/terminology.md) — domain vocabulary
- [docs/specs/content/tone-of-voice.md](docs/specs/content/tone-of-voice.md) — writing tone
- [docs/specs/content/formatting.md](docs/specs/content/formatting.md) — content formatting rules
