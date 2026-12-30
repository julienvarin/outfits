-- The wardrobe's database. Everyone sees only their own rows, and only people with an invite get an account.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated, service_role;

-- One row per invited person. The code itself is never stored, only its hash. start is what a new wardrobe begins with.
create table public.invites (
  code_hash text primary key,
  note text not null default '',
  email text unique,
  user_id uuid unique references auth.users (id) on delete set null,
  start jsonb not null default '{}',
  used_at timestamptz,
  expires_at timestamptz not null default now() + interval '30 days',
  created_at timestamptz not null default now()
);
-- Everything the page keeps: added pieces, edits, fits, and "me" (how the 3D figure looks).
create table public.items (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind text not null check (kind in ('pieces', 'edits', 'fits', 'me')),
  id text not null check (length(id) between 1 and 64),
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 400000),
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);
-- How many pictures each person had read per day, so the API credits can't run away.
create table public.readings (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default current_date,
  n int not null default 0,
  primary key (user_id, day)
);

alter table public.invites enable row level security;
alter table public.items enable row level security;
alter table public.readings enable row level security;
revoke all on public.invites, public.items, public.readings from anon, authenticated;
grant select, insert, update, delete on public.items to authenticated;
grant all on public.invites, public.items, public.readings to service_role;

create function private.is_member() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.invites where user_id = (select auth.uid())) $$;
revoke all on function private.is_member() from public, anon;
grant execute on function private.is_member() to authenticated;

create policy "own rows" on public.items for all to authenticated
  using (user_id = (select auth.uid()) and (select private.is_member()))
  with check (user_id = (select auth.uid()) and (select private.is_member()));

-- Supabase lets anyone ask for an account; this turns away everyone who isn't using an invite right now.
create function private.only_invited() returns trigger language plpgsql security definer set search_path = '' as
$$ begin
  if not exists (select 1 from public.invites where email = lower(new.email) and user_id is null and used_at > now() - interval '5 minutes') then
    raise exception 'invite only';
  end if;
  return new;
end $$;
revoke all on function private.only_invited() from public, anon, authenticated;
create trigger only_invited before insert on auth.users for each row execute function private.only_invited();

-- Counts one reading. False once the person's day or everyone's month is used up.
create function public.take_reading(who uuid, per_day int, per_month int) returns boolean language plpgsql security definer set search_path = '' as
$$ declare got int; begin
  if (select coalesce(sum(n), 0) from public.readings where day >= date_trunc('month', current_date)) >= per_month then return false; end if;
  insert into public.readings as r (user_id, n) values (who, 1)
    on conflict (user_id, day) do update set n = r.n + 1 where r.n < per_day returning n into got;
  return got is not null;
end $$;
revoke all on function public.take_reading(uuid, int, int) from public, anon, authenticated;
grant execute on function public.take_reading(uuid, int, int) to service_role;
