# Onboarding de perfil

> Status: **implementado na branch `feat/onboarding`** (ainda sem merge). Os pontos **[validar]** seguem abertos e foram implementados com a opção descrita aqui.

## Objetivo

O Ondina serve para **decidir rápido se vale a pena surfar hoje, e onde**. Hoje a home mostra cerca de 130 praias para todo mundo, e o usuário precisa achar a dele toda vez. A hipótese H2 de [USER_BEHAVIOR.md](../analytics/USER_BEHAVIOR.md) é que o usuário tem "sua praia", uma ou duas no máximo.

O onboarding pede o mínimo logo depois do login para que a home já abra com as praias do usuário.

- **Personalização:** só das praias. As escolhidas no onboarding entram nas **Favoritas**, a primeira galeria da home (ver [home-galerias.md](home-galerias.md)).
- **Prancha e tempo de surf:** ficam guardados no perfil e **não mudam o veredito**. A regra do veredito continua a mesma para todos (ver `ALGORITHM.md`).
- **Momento de valor:** a primeira home depois do onboarding já mostra as Favoritas com o veredito de hoje. Não há tela de conclusão.

## Quando aparece

| Situação | Comportamento |
|---|---|
| Primeiro login, perfil sem `onboarded_at` e sem `skipped_at` | Abre `/bem-vindo` |
| Login de quem já concluiu ou pulou | Fluxo normal, sem onboarding |
| Sessão restaurada ao recarregar a página | Nada acontece: sem onboarding e sem o toast "Login realizado" |
| Usuário logado entra direto em `/bem-vindo` | Mostra o fluxo, com os campos já preenchidos |
| Usuário deslogado entra em `/bem-vindo` | Vai para `/login` |

- O gatilho vale para os três caminhos de login: `AuthModal`, `LoginPage` e o retorno do Google OAuth.
- Hoje `AuthRedirectHandler` (`src/App.jsx`) trata reload como login, e o toast "Login realizado" aparece a cada recarga. Isso precisa ser corrigido junto. Login novo é só o que vem de um evento `SIGNED_IN` real.
- Ao concluir ou pular, o usuário volta para o destino original (`authFrom`, quando houver) ou vai para a home.

## Formato

- É uma rota em tela cheia, `/bem-vindo`, pensada para mobile, com o layout padrão (`maxWidth: 680`).
- O header aparece sem o menu e sem a busca. À esquerda fica a seta de voltar (a partir do passo 2), e à direita o link "Pular".
- Uma barra de progresso com um segmento por passo (5, ou 4 quando o passo de localização não aparece) fica no topo, em P&B: preenchido em `--text-primary` e vazio em `--border-primary`.
- O rodapé tem um botão principal fixo (`size="xl"`, largura total): "Continuar" nos passos intermediários e "Concluir" no último. No passo de localização ele vira "Usar minha localização". Nos passos de prancha e tempo de surf ele só habilita depois de uma escolha; para seguir sem escolher, o caminho é "Pular".
- **"Pular"** pula só o passo atual. Pular todos os passos conta como pular o onboarding e grava `skipped_at`.

## Passos

A ordem vai do campo mais rápido para o mais útil e depois para os opcionais. **[validar]** a ordem.

### 1. Nome e foto

**"Como a gente te chama?"**

- **Nome:** campo de texto preenchido com `user_metadata.full_name` do Google. No cadastro por e-mail, começa vazio.
- **Foto:**
  - Mostra um avatar circular de 96px, com a foto do Google (`user_metadata.avatar_url`) ou as iniciais do nome sobre `--surface-terciary`.
  - O link "Trocar foto" abre o seletor de arquivos do sistema, que no celular inclui a câmera.
  - Aceita JPG, PNG ou HEIC de até 5 MB. O app recorta em quadrado e reduz para 512px antes do upload.
- **"Continuar":** sempre habilitado. Se o nome ficar vazio, o app usa a parte do e-mail antes do @ onde precisar exibir um nome.

### 2. Localização

**"Quer ver as praias perto de você?"**

Texto de apoio: "Com a sua localização, a gente sugere as praias mais próximas e organiza a home por distância."

- Ilustração centralizada: um mapinha fictício em P&B (terra, mar com ondas, praias na costa) com um pin pulando de leve sobre uma praia (`LocationIllustration`; sem animação com reduced motion). O botão principal é "Usar minha localização" e dispara o pedido do navegador.
- **Liberou:** avança direto para as praias, com as coordenadas gravadas no mesmo cache da home.
- **Site bloqueado:** "A localização tá bloqueada pra este site. Clica no cadeado ao lado do endereço, libera a localização e o botão volta. Ou segue sem." O botão vira "Continuar". O aviso aparece assim que a tela abre, e o botão volta sozinho se a pessoa liberar pelo cadeado.
- **Aparelho não achou a posição:** mensagem com o caminho dos Serviços de Localização no Mac. O botão vira "Tentar de novo".
- **Demorou demais:** "Demorou demais pra achar sua localização. Tenta de novo." O botão vira "Tentar de novo".
- **Já liberada antes:** o passo não aparece.
- O navegador não deixa nenhum site reabrir o pedido de localização depois de um bloqueio.

### 3. Praias favoritas

**"Onde você costuma surfar?"**

Texto de apoio: "Elas vão aparecer primeiro na sua home."

- **Busca:**
  - Mesmo campo e mesma regra da home: ignora acento e aceita sigla de estado (`SP`, `BA`).
  - Sem busca digitada, a lista mostra as **praias mais próximas** quando a localização está ligada. Sem localização, mostra a lista em ordem alfabética, agrupada por estado.
  - Cada item mostra o nome, o estado e um check à direita quando está selecionado. O item ocupa a linha inteira e tem altura mínima de 44px.
- **Com localização:** a lista abre com as 5 praias mais próximas em "Perto de você", como sugestão, e o resto em "Todas as praias", também por distância. Nada vem marcado sozinho.
- **Em `/perfil`:** como lá não há passo de localização, um botão "Usar minha localização" (outline) aparece acima da lista quando ela não está liberada.
- **Selecionadas:** aparecem como chips acima da lista, com nome e ×. Tocar no × desmarca.
- **Quantidade:** sem mínimo e sem máximo. **[validar]** se vale sugerir um limite, como "até 5".
- **Gravação:** em `favorites`, a mesma tabela do coração da BeachPage. Quem já tinha favoritas chega com elas marcadas.
- **Busca sem resultado:** "Nenhuma praia encontrada." (`StateMessage` compact, ícone `Search`).

### 4. Prancha

**"Qual prancha você usa?"**

Texto de apoio: "Usa mais de uma? Marca todas." (o título fica no singular, que é o caso comum; o apoio avisa quem usa mais de uma)

Escolha **múltipla**, com um card por opção (linha inteira, altura de 56px, check à direita nas marcadas). **"Ainda não sei"** é exclusiva: marcá-la desmarca as outras, e marcar uma prancha desmarca ela. "Continuar" habilita com pelo menos uma marcada. Grava em `profiles.boards` (lista; `004_profiles_boards.sql`).

| Valor | Label |
|---|---|
| `longboard` | Longboard |
| `funboard` | Funboard |
| `shortboard` | Pranchinha |
| `bodyboard` | Bodyboard |
| `unknown` | Ainda não sei |

**[validar]** as opções. Ficaram de fora SUP, bodysurf e foil.

### 5. Nível no surf

**"Qual é o seu nível no surf?"**

Escolha única. Cada card tem o nome em negrito e uma linha de apoio com o marco daquele nível (escala baseada em Surf Maroc, Surf Simply e Lapoint). Grava em `profiles.level` (`005_profiles_level.sql`).

| Valor | Nome | Apoio |
|---|---|---|
| `first_timer` | Estreante | Nunca surfei ou tô nas primeiras aulas. |
| `beginner` | Iniciante | Pego onda na espuma. |
| `progressing` | Em evolução | Tô começando a pegar onda verde. |
| `intermediate` | Intermediário | Passo a arrebentação e faço curvas. |
| `consistent` | Consistente | Ligo as curvas e gero velocidade. |
| `advanced` | Avançado | Faço manobras e encaro mar grande. |
| `expert` | Expert | Surfo qualquer mar. |

Nível e tempo são perguntas separadas de propósito: tempo de surf não diz o nível (quem surfa há 4 anos pode ser intermediário).

### 6. Tempo de surf

**"Há quanto tempo você surfa?"**

Escolha única, no mesmo componente de card do passo de prancha:

| Valor | Label |
|---|---|
| `lt1` | Tô começando |
| `1to3` | 1 a 3 anos |
| `3to10` | 3 a 10 anos |
| `gt10` | Mais de 10 anos |

**[validar]** as faixas.

"Concluir" grava `onboarded_at` e leva para o destino.

## Tela inicial: convite

Primeira tela do `/bem-vindo`, antes do passo 1. Sem barra de progresso, sem voltar e sem "Pular" no topo.

- Conteúdo **centralizado** na tela (vertical e horizontal), em tamanho maior: foto (96px), título em `text-token-title` (32px) **"Oi, {primeiro nome}! Bora deixar o Ondina do seu jeito?"** (sem nome: **"Oi! Bora deixar o Ondina do seu jeito?"**) e apoio em 18px.
- Sem foto e sem nome, o avatar mostra um ícone neutro de pessoa (nunca "?"). O começo do e-mail não é usado como nome.
- Apoio: "A gente pergunta suas praias, sua prancha e seu nível no surf. Suas praias favoritas vão pro topo da home."
- Aviso abaixo do apoio: "Seus dados são usados como explica a política de privacidade." O link abre o texto num modal (`PrivacyNote`). Está aqui porque quem entra pelo balão do Google não passa pelo aviso das telas de login.
- Botões fixos: **"Começar"** (vai para o passo 1) e **"Agora não"** (grava `skipped_at` e vai para o destino; o banner "Complete seu perfil" convida depois).
- Eventos: `onboarding_intro_started`; `onboarding_skipped` com `at: "intro"`.

## Tela final: "Tudo pronto"

Depois de "Concluir" no último passo (quem pula o onboarding inteiro vai direto ao destino, sem essa tela).

- Foto (72px) e o título **"Tudo pronto, {primeiro nome}!"** (sem nome: "Tudo pronto!"). Sem "Bem-vindo/a" (gênero) e sem "Parabéns".
- Apoio: "Suas Favoritas já estão no topo da home. Olha como tá o mar hoje:".
- Até 3 favoritas com o veredito de hoje (mesmo `BeachCard` da home), da melhor para a pior: Bom › Marola › Storm › Flat. Tocar num card abre a praia.
- Botão fixo: **"Ver {Praia}"**, a favorita que está melhor hoje. Sem favoritas: apoio "Abre uma praia e toca em ♥ Favoritar pra ela aparecer no topo da home." e botão **"Ver as praias"** (home).
- Sem barra de progresso nem "Pular". Se a previsão falhar, os cards somem e o apoio fica só "Suas Favoritas já estão no topo da home."
- Evento: `onboarding_welcome_cta` (`target`: beach / home, `beach`, `from`: button / card).

## Visitante

- O onboarding é só para quem tem conta. O convite ao login fica no Google One Tap, na galeria Favoritas vazia e no botão "Favoritar praia" (todos já em produção).

## Navegação (nunca prender a pessoa)

- **Perfil, Favoritas e Alertas:** a seta de voltar leva sempre à home, como a página da praia (não depende do histórico do navegador, que pode estar vazio ou repetido).
- **Onboarding:** a seta aparece em todos os passos. No 1º passo, volta para a tela inicial (onde tem "Agora não"). Vindo do Perfil ("Completar perfil" ou editar um item), a seta no primeiro passo aberto volta para o Perfil.
- **Editar um item:** "Salvar" e a seta voltam para o Perfil desempilhando o histórico, sem criar uma segunda cópia do Perfil.

## Regras visuais

- **Listas de opções (cards selecionáveis):** quando há uma escolha feita, as opções não escolhidas ficam com 50% de opacidade (voltam ao passar o mouse). O nome da opção usa o mesmo tamanho do nome da praia no card (`text-headline`, bold).

- **Seleção neutra:**
  - Card selecionado: borda de 2px em `--text-primary` e check à direita.
  - Card não selecionado: borda de 1px em `--border-primary`.
  - Cor de condição só aparece no veredito, nunca no onboarding.
- Toda área tocável tem pelo menos 44px (`--touch-target`).
- Os títulos dos passos usam `text-token-title-sm` (24px, para caber no celular) e os textos de apoio usam `--text-secondary`.
- A única ilustração é o mapinha do passo de localização. Não há texto motivacional nem estimativa de tempo.

## Retomada e edição

- **Banner na home** (logado, perfil sem `onboarded_at`, incluindo quem pulou):
  - Texto: "Complete seu perfil" + "Escolhe suas favoritas e conta um pouco do seu surf." Botão `outline`: "Completar" (abre `/bem-vindo`).
  - Tem um × para dispensar. Depois de dispensado, volta em 7 dias (`localStorage`).
- **Menu:** ganha "Perfil" para quem está logado, acima de "Sair". Favoritas e Alertas continuam como itens próprios.
- **`/perfil` tem o perfil e, no fim, o bloco "Conta", e nunca mostra formulário solto.** Favoritas e Alertas **não** entram aqui: são páginas próprias (`/favoritos`, `/alertas`) no menu.
  - **Identidade:** foto (72px), nome e e-mail.
  - **Cartão de progresso** (fundo preto, só quando falta algo): "Seu perfil tá {N}% completo", "{feitos} de {total}", uma barra e o checklist (Nome, Foto, Prancha, Nível no surf, Tempo de surf). Itens feitos ficam riscados e apagados; cada item pendente abre o passo dele. Botão **"Completar perfil"** começa o onboarding no primeiro item que falta (sem a tela inicial) e termina na tela "Tudo pronto".
    - Padrões de mercado aplicados: progresso em número e lista (não só barra), nunca começa do zero (nome e foto do Google já contam), cada pendência leva direto a ela, sem bloquear nada.
  - **Resumo "Seu perfil":** uma linha por item com o valor (ou "Não preenchido") e "Editar"/"Adicionar". O toque abre **o passo do onboarding em modo de edição**: sem barra de progresso nem "Pular", botão "Salvar", e volta para `/perfil` com o toast "Perfil atualizado".
  - **Bloco "Conta"** (no fim, também quando o perfil não carrega): um cartão com e-mail, "Sair" e, na última linha, "Excluir conta" em vermelho. Vira página própria quando entrarem senha e notificações.
    - **Excluir conta** pede confirmação e é imediato: `DELETE /account` no ondina-api apaga foto, favoritas, alertas, login e perfil, e pede ao PostHog para apagar pessoa, eventos e gravações. Depois o app limpa o aparelho e abre a home com o aviso.
    - API (Vercel): `POSTHOG_PERSONAL_API_KEY` (escopo `person:write`) e `POSTHOG_PROJECT_ID`. Sem elas a conta é excluída, mas o histórico fica no PostHog e o id vai para o log.
    - Eventos: `account_delete_opened`; `account_deleted` (anônimo, sem ligação com a conta apagada).
  - Eventos: `profile_item_opened` (`item`, `from`: checklist / summary), `profile_complete_clicked` (`percent`, `first`), `profile_item_edited` (`item`).

## Estados

| Estado | Comportamento |
|---|---|
| Carregando o perfil (antes de decidir se mostra o onboarding) | Sem tela própria. A rota atual continua carregando. |
| Carregando a lista de praias (passo de praias) | Skeleton das linhas, sem texto |
| Erro no upload da foto | Mensagem curta embaixo do avatar: "Não deu pra subir a foto. Tenta de novo." O usuário pode continuar sem a foto. |
| Arquivo inválido ou maior que 5 MB | "Essa foto não rola. Usa JPG ou PNG de até 5 MB." |
| Falha ao salvar um passo | O usuário avança mesmo assim e o app tenta salvar de novo ao concluir. Se falhar de novo: toast "Não deu pra salvar seu perfil. Tenta de novo em Perfil." |
| Sem conexão ao abrir `/bem-vindo` | `ErrorState` padrão ("Não deu pra carregar.") |

## Métricas

Eventos novos no PostHog. Hoje o app não tem nenhum evento próprio, só autocapture.

| Evento | Propriedades |
|---|---|
| `onboarding_started` | `method` (google / email) |
| `onboarding_step_completed` | `step` (1–5, na ordem exibida), `skipped` (bool) |
| `onboarding_completed` | `favorites_count`, `boards`, `level`, `experience`, `has_custom_photo`, `skipped_steps` |
| `onboarding_location` | `granted` (bool), `reason` (blocked / unavailable / timeout) quando negada |
| `onboarding_skipped` | — (todos os passos pulados) |
| `profile_banner_clicked` / `profile_banner_dismissed` | — |

Também entra `posthog.identify(user.id)` depois do login, para ligar a navegação anônima ao usuário logado. Essa é uma lacuna já registrada em USER_BEHAVIOR.md.

O que acompanhar:
- % de usuários que concluem o onboarding;
- passo com mais "Pular";
- distribuição de `favorites_count`, que testa a H2;
- retorno em D7 de quem concluiu em comparação com quem pulou.

## Dados

Resumo para o plano técnico.

- **SQL:** `supabase/migrations/001_profiles.sql` (rodar no SQL Editor do Supabase).
- **Tabela `profiles`** (Supabase, com RLS em que cada usuário lê e escreve só a própria linha):
  - `id` (= `auth.users.id`), `name`, `avatar_url`, `boards` (lista; `board` antigo sem uso), `level`, `experience`, `onboarded_at`, `skipped_at`, `updated_at`.
- **Bucket `avatars`** (Supabase Storage): caminho `avatars/{user_id}.jpg`, leitura pública e escrita só pelo dono.
- **Favoritas:** continuam em `favorites` (`user_id`, `beach_name`), usando `src/lib/favorites.js` e `src/hooks/useFavorites.js`.
- **Mudanças só no `ondina-app` e no Supabase.** O `ondina-api` não muda.

## Fora do escopo

- Veredito ajustado ao surfista. Prancha e tempo de surf passam a ser coletados, e isso fica como ideia futura.
- Notificações ("deu bom na sua praia").
- Perfil público e recursos sociais.
- Onboarding para usuário deslogado.
