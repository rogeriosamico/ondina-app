// A gravação de sessão do PostHog guarda também o endereço de tudo que a página baixa. Endereço
// externo pode trazer dado pessoal: a foto de perfil (Supabase, Google) e a coordenada exata da
// pessoa (busca do nome da cidade). Guarda só o domínio; os do próprio app e da API ficam inteiros.
const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:3000";
const FULL_URL_ORIGINS = [window.location.origin, new URL(API_BASE).origin];

export function maskReplayRequest(request) {
  try {
    const { origin } = new URL(request.name, window.location.href);
    return FULL_URL_ORIGINS.includes(origin) ? request : { ...request, name: `${origin}/` };
  } catch {
    return null; // endereço que não dá para ler não é gravado
  }
}
