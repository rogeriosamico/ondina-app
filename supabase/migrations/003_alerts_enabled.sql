-- Alerta ligado/desligado sem sair da lista (página /alertas). Rodar no SQL Editor do Supabase.
-- Pode rodar de novo sem quebrar. Alertas existentes ficam ligados.

alter table public.alerts add column if not exists enabled boolean not null default true;

-- O toggle atualiza a linha: precisa de permissão de UPDATE na própria linha.
drop policy if exists "alerts_update_own" on public.alerts;
create policy "alerts_update_own" on public.alerts
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
