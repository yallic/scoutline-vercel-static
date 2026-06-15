create extension if not exists pgcrypto;

create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  scout text not null check (scout in ('Fatih', 'Oguz')),
  name text not null,
  age integer not null check (age between 15 and 45),
  position text not null,
  country text not null,
  team text not null,
  discovered_at date not null,
  initial_value numeric(10, 2) not null default 0,
  current_value numeric(10, 2) not null default 0,
  initial_goals integer not null default 0,
  current_goals integer not null default 0,
  initial_assists integer not null default 0,
  current_assists integer not null default 0,
  note text not null default '',
  transfermarkt_url text,
  external_player_id text,
  last_synced_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists players_set_updated_at on public.players;

create trigger players_set_updated_at
before update on public.players
for each row
execute function public.set_updated_at();

alter table public.players enable row level security;

drop policy if exists "No direct browser access" on public.players;

create policy "No direct browser access"
on public.players
for all
using (false)
with check (false);

insert into public.players (
  scout, name, age, position, country, team, discovered_at,
  initial_value, current_value, initial_goals, current_goals,
  initial_assists, current_assists, note
) values
  ('Fatih', 'Kenan Yildiz', 21, 'Kanat', 'Turkiye', 'Juventus', '2025-09-01', 18, 35, 1, 7, 1, 4, 'Dar alanda rahat, buyuk maclarda sorumluluk aliyor. Sol kanattan ice kat etmesi degerli.'),
  ('Oguz', 'Can Uzun', 20, 'Forvet', 'Turkiye', 'Eintracht Frankfurt', '2025-08-20', 9, 18, 2, 8, 0, 3, 'Ceza sahasi ici sezgisi iyi. Gol kokusu var, duzenli sure alirsa yukari gider.'),
  ('Fatih', 'Jorrel Hato', 20, 'Stoper', 'Hollanda', 'Ajax', '2025-11-12', 22, 30, 0, 1, 1, 2, 'Sol ayakli stoper, oyun kurulumunda sakin. Yasa gore olgun.'),
  ('Oguz', 'Semih Kilicsoy', 20, 'Forvet', 'Turkiye', 'Besiktas', '2025-10-04', 7, 12, 4, 10, 1, 2, 'Bitiriciligi guclu. Sirti donuk oyun ve devamlilik takip edilmeli.')
on conflict do nothing;
