-- Dot.Learn database. Paste this whole file into Supabase: SQL Editor > New query > Run.
-- Accounts use a username and password only (no email is collected), so the
-- app signs students up with an internal address <username>@students.dot-learn.app.
-- In Supabase: Authentication > Sign In / Providers > Email: turn OFF "Confirm email".

create extension if not exists citext;

-- Public profile: username, school and level. Readable only by its owner;
-- leaderboards are served through the functions below.
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  username citext not null unique check (char_length(username) between 3 and 20 and username ~ '^[A-Za-z0-9_.]+$'),
  school text not null check (char_length(school) between 3 and 80),
  level text not null default 'gcse' check (level in ('gcse', 'alevel')),
  created_at timestamptz not null default now()
);

-- XP totals. Students can't write these directly: only add_xp() changes them.
create table if not exists public.xp (
  user_id uuid primary key references auth.users on delete cascade,
  total integer not null default 0,
  week integer not null default 0,
  week_start date not null default date_trunc('week', now())::date,
  day integer not null default 0,
  day_date date not null default current_date
);

-- Everything the app saves on the device, copied here so it follows the student.
create table if not exists public.progress (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.xp enable row level security;
alter table public.progress enable row level security;

drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
drop policy if exists "own profile insert" on public.profiles;
create policy "own profile insert" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (auth.uid() = id);

drop policy if exists "own xp read" on public.xp;
create policy "own xp read" on public.xp for select using (auth.uid() = user_id);

drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Is a username free? Callable before signing up.
create or replace function public.username_available(name text) returns boolean
language sql security definer set search_path = public as $$
  select not exists (select 1 from profiles where username = name::citext);
$$;

-- Add XP for the signed-in student. Capped per call and per day to stop cheating.
create or replace function public.add_xp(amount integer) returns integer
language plpgsql security definer set search_path = public as $$
declare
  a integer := least(greatest(coalesce(amount, 0), 0), 200);
  r public.xp;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  insert into xp (user_id) values (auth.uid()) on conflict (user_id) do nothing;
  select * into r from xp where user_id = auth.uid() for update;
  if r.day_date <> current_date then r.day := 0; r.day_date := current_date; end if;
  if r.week_start <> date_trunc('week', now())::date then r.week := 0; r.week_start := date_trunc('week', now())::date; end if;
  a := least(a, greatest(0, 3000 - r.day));
  update xp set total = r.total + a, week = r.week + a, week_start = r.week_start, day = r.day + a, day_date = r.day_date
    where user_id = auth.uid();
  return r.total + a;
end $$;

-- Schools ranked by XP this week (or all time). Public: shows school names and totals only.
create or replace function public.school_leaderboard(period text default 'week', lvl text default null)
returns table (school text, xp bigint, students bigint)
language sql security definer set search_path = public as $$
  select p.school,
         sum(case when period = 'week' then (case when x.week_start = date_trunc('week', now())::date then x.week else 0 end) else x.total end)::bigint as xp,
         count(*)::bigint as students
  from profiles p join xp x on x.user_id = p.id
  where lvl is null or p.level = lvl
  group by p.school
  order by xp desc
  limit 50;
$$;

-- Top students in the caller's own school. Only signed-in students see usernames, and only from their school.
create or replace function public.my_school_board(period text default 'week')
returns table (username text, xp integer, is_me boolean)
language sql security definer set search_path = public as $$
  select p.username::text,
         (case when period = 'week' then (case when x.week_start = date_trunc('week', now())::date then x.week else 0 end) else x.total end) as xp,
         p.id = auth.uid() as is_me
  from profiles p join xp x on x.user_id = p.id
  where p.school = (select school from profiles where id = auth.uid())
  order by xp desc
  limit 50;
$$;

-- Schools other students have typed, so classmates pick the same spelling.
create or replace function public.known_schools(q text)
returns table (school text, students bigint)
language sql security definer set search_path = public as $$
  select school, count(*) from profiles where school ilike '%' || q || '%' group by school order by count(*) desc limit 8;
$$;

grant execute on function public.username_available(text) to anon, authenticated;
grant execute on function public.school_leaderboard(text, text) to anon, authenticated;
grant execute on function public.known_schools(text) to anon, authenticated;
grant execute on function public.add_xp(integer) to authenticated;
grant execute on function public.my_school_board(text) to authenticated;
