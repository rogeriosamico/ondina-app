-- Nível no surf (passo "Qual é o seu nível no surf?"), separado do tempo de surf (experience).
-- Rodar no SQL Editor do Supabase. Pode rodar de novo sem quebrar.

alter table public.profiles add column if not exists level text;

alter table public.profiles drop constraint if exists profiles_level_check;
alter table public.profiles add constraint profiles_level_check
  check (level in ('first_timer', 'beginner', 'progressing', 'intermediate', 'consistent', 'advanced', 'expert'));
