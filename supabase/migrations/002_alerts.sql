-- Alertas "me avisa quando der Bom" (beta). Rodar no SQL Editor do Supabase.
-- O envio é feito pelo ondina-api (GET /alerts/run) com a service role, que ignora o RLS.

create table if not exists public.alerts (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  beach_name    text not null,
  created_at    timestamptz not null default now(),
  -- Dia (de Brasília) para o qual o último e-mail foi enviado: evita mandar duas vezes.
  last_sent_for date,
  unique (user_id, beach_name)
);

alter table public.alerts enable row level security;

drop policy if exists "alerts_select_own" on public.alerts;
create policy "alerts_select_own" on public.alerts
  for select using (auth.uid() = user_id);

drop policy if exists "alerts_insert_own" on public.alerts;
create policy "alerts_insert_own" on public.alerts
  for insert with check (auth.uid() = user_id);

drop policy if exists "alerts_delete_own" on public.alerts;
create policy "alerts_delete_own" on public.alerts
  for delete using (auth.uid() = user_id);
