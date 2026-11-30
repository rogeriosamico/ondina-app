import { createClient } from "@supabase/supabase-js";

// Opções explícitas (são os padrões do supabase-js) para não depender de mudança de versão:
// sessão no localStorage, refresh automático e leitura do token na volta do Google.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  }
);
