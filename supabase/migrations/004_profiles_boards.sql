-- Várias pranchas por perfil (passo "Quais pranchas você usa?"). Rodar no SQL Editor do Supabase.
-- Pode rodar de novo sem quebrar. A coluna antiga `board` fica, sem uso, só por segurança.

alter table public.profiles add column if not exists boards text[] not null default '{}';

alter table public.profiles drop constraint if exists profiles_boards_check;
alter table public.profiles add constraint profiles_boards_check
  check (boards <@ array['longboard', 'funboard', 'shortboard', 'bodyboard', 'unknown']::text[]);

-- Quem já tinha uma prancha salva passa a ter a lista com ela.
update public.profiles set boards = array[board] where board is not null and boards = '{}';
