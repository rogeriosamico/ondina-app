# Google One Tap

Balão discreto do Google ("Continuar como …") para visitante entrar com 1 toque, sem abrir o modal de login. Não bloqueia a tela; se a pessoa fechar, o próprio Google espaça as próximas aparições.

- Componente: `src/components/GoogleOneTap.jsx`, montado em `src/App.jsx`.
- Não aparece em: login, cadastro, esqueci/redefinir senha e `/bem-vindo`.
- Login: `signInWithIdToken` do Supabase com nonce (`signInWithGoogleIdToken` em `src/lib/auth.js`). Conta como login de verdade: toast "Login realizado" e volta para `authFrom`, se houver.
- Sem `VITE_GOOGLE_CLIENT_ID`, ou se o script do Google não carregar (bloqueador, offline), o componente não faz nada.

## Configuração

- `VITE_GOOGLE_CLIENT_ID`: o mesmo Client ID do provedor Google no Supabase.
- Google Cloud › Credentials › o Client ID › **Authorized JavaScript origins**:
  - `http://localhost` e `http://localhost:5173` (o One Tap exige as duas no localhost);
  - `https://www.ondina.surf`.

## Métricas (PostHog)

| Evento | Propriedades |
|---|---|
| `one_tap_prompted` | `path` |
| `one_tap_login` | `success`, `path` |
