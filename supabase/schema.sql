-- Prime: "Play with a friend" backend.
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- It is safe to run again (it replaces the functions).
--
-- Security model: both tables have row-level security turned ON with NO policies,
-- so the app can never read or write them directly. Everything goes through the
-- functions below (SECURITY DEFINER), which never return the secret number
-- before the round is finished and never return the other player's guesses.

create table if not exists rooms (
  code text primary key,
  level text not null check (level in ('easy','medium','hard')),
  status text not null default 'waiting',      -- waiting | ready | playing | finished | cancelled
  host_id uuid not null,
  host_name text not null,
  guest_id uuid,
  guest_name text,
  secret int,
  round int not null default 1,
  winner text,                                  -- host | guest | draw
  started_at timestamptz,
  finished_at timestamptz,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '10 minutes'
);

create table if not exists guesses (
  id bigserial primary key,
  room_code text not null references rooms(code) on delete cascade,
  round int not null,
  player_id uuid not null,
  value int not null,
  result text not null,                         -- low | high | correct
  created_at timestamptz not null default now()
);
create index if not exists guesses_room_round on guesses(room_code, round);

alter table rooms enable row level security;
alter table guesses enable row level security;
revoke all on rooms from anon, authenticated;
revoke all on guesses from anon, authenticated;

-- ---------- helpers (not callable by the app) ----------

create or replace function prime_level_max(p_level text) returns int
language sql immutable set search_path = public, pg_catalog as $$
  select case p_level when 'easy' then 10 when 'medium' then 50 else 100 end
$$;

create or replace function prime_level_tries(p_level text) returns int
language sql immutable set search_path = public, pg_catalog as $$
  select case p_level when 'easy' then 3 when 'medium' then 5 else 7 end
$$;

-- Secure random int in [1, n] (gen_random_uuid uses a cryptographic RNG).
create or replace function prime_secure_int(n int) returns int
language sql volatile set search_path = public, pg_catalog as $$
  select (('x' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))::bit(32)::bigint % n)::int + 1
$$;

create or replace function prime_clean_name(p text) returns text
language sql immutable set search_path = public, pg_catalog as $$
  select left(regexp_replace(btrim(coalesce(p, '')), '\s+', ' ', 'g'), 20)
$$;

-- Player summary for the current round: tries used, found?, ms to find, done?, time finished
create or replace function prime_player(p_code text, p_round int, p_player uuid, p_level text, p_started timestamptz)
returns table(tries int, found boolean, time_ms bigint, done boolean, done_at timestamptz)
language sql stable set search_path = public, pg_catalog as $$
  with g as (
    select * from guesses where room_code = p_code and round = p_round and player_id = p_player
  )
  select
    (select count(*)::int from g),
    exists(select 1 from g where result = 'correct'),
    (select (extract(epoch from (min(created_at) - p_started)) * 1000)::bigint from g where result = 'correct'),
    exists(select 1 from g where result = 'correct') or (select count(*) from g) >= prime_level_tries(p_level),
    case when exists(select 1 from g where result = 'correct') or (select count(*) from g) >= prime_level_tries(p_level)
         then (select max(created_at) from g) end
$$;

-- Ends the round when both players are done, or 60 s after the first one finished.
create or replace function prime_finalize(p_code text) returns void
language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  h record; g record;
  w text;
begin
  select * into r from rooms where code = p_code for update;
  if not found or r.status <> 'playing' then return; end if;
  select * into h from prime_player(r.code, r.round, r.host_id, r.level, r.started_at);
  select * into g from prime_player(r.code, r.round, r.guest_id, r.level, r.started_at);

  if not (h.done and g.done) then
    -- one finished more than 60 s ago: the other is treated as out of tries
    if not ((h.done and h.done_at < now() - interval '60 seconds')
         or (g.done and g.done_at < now() - interval '60 seconds')) then
      return;
    end if;
  end if;

  if h.found and not g.found then w := 'host';
  elsif g.found and not h.found then w := 'guest';
  elsif not h.found and not g.found then w := 'draw';
  elsif h.tries <> g.tries then w := case when h.tries < g.tries then 'host' else 'guest' end;
  elsif h.time_ms = g.time_ms then w := 'draw';
  else w := case when h.time_ms < g.time_ms then 'host' else 'guest' end;
  end if;

  update rooms set status = 'finished', winner = w, finished_at = now() where code = r.code;
end $$;

-- ---------- functions the app calls ----------

create or replace function prime_create_room(p_player uuid, p_name text, p_level text)
returns text language plpgsql security definer set search_path = public as $$
declare
  alphabet text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  c text;
  i int;
begin
  if p_level not in ('easy','medium','hard') then raise exception 'bad level'; end if;
  if prime_clean_name(p_name) = '' then raise exception 'bad name'; end if;
  -- tidy up: old rooms (guesses cascade)
  delete from rooms where created_at < now() - interval '24 hours';
  update rooms set status = 'cancelled' where host_id = p_player and status in ('waiting','ready');
  loop
    c := '';
    for i in 1..4 loop
      c := c || substr(alphabet, prime_secure_int(length(alphabet)), 1);
    end loop;
    exit when not exists (select 1 from rooms where code = c);
  end loop;
  insert into rooms(code, level, host_id, host_name) values (c, p_level, p_player, prime_clean_name(p_name));
  return c;
end $$;

-- returns: ok | not_found | full | expired
create or replace function prime_join_room(p_code text, p_player uuid, p_name text)
returns text language plpgsql security definer set search_path = public as $$
declare r rooms%rowtype;
begin
  select * into r from rooms where code = upper(p_code) for update;
  if not found then return 'not_found'; end if;
  if r.host_id = p_player or r.guest_id = p_player then
    if r.status = 'cancelled' then return 'expired'; end if;
    return 'ok';
  end if;
  if r.status = 'cancelled' then return 'expired'; end if;
  if r.guest_id is not null then return 'full'; end if;
  if r.expires_at < now() then return 'expired'; end if;
  if prime_clean_name(p_name) = '' then return 'not_found'; end if;
  update rooms set guest_id = p_player, guest_name = prime_clean_name(p_name), status = 'ready',
    expires_at = now() + interval '24 hours'
    where code = r.code;
  return 'ok';
end $$;

create or replace function prime_set_level(p_code text, p_player uuid, p_level text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if p_level not in ('easy','medium','hard') then return false; end if;
  update rooms set level = p_level
    where code = p_code and host_id = p_player and status in ('waiting','ready');
  return found;
end $$;

create or replace function prime_start_room(p_code text, p_player uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare r rooms%rowtype;
begin
  select * into r from rooms where code = p_code for update;
  if not found or r.host_id <> p_player or r.guest_id is null or r.status <> 'ready' then return false; end if;
  update rooms set status = 'playing', secret = prime_secure_int(prime_level_max(r.level)),
    started_at = now(), winner = null, finished_at = null
    where code = r.code;
  return true;
end $$;

-- returns { ok, error?, result?, tries_left? }   error: empty | out_of_range | repeat | no_tries | not_playing
create or replace function prime_submit_guess(p_code text, p_player uuid, p_value int)
returns json language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  me record;
  res text;
  maxv int;
  tries int;
begin
  select * into r from rooms where code = p_code;
  if not found or r.status <> 'playing' or p_player not in (r.host_id, coalesce(r.guest_id, r.host_id)) then
    return json_build_object('ok', false, 'error', 'not_playing');
  end if;
  maxv := prime_level_max(r.level);
  tries := prime_level_tries(r.level);
  if p_value is null then return json_build_object('ok', false, 'error', 'empty'); end if;
  if p_value < 1 or p_value > maxv then return json_build_object('ok', false, 'error', 'out_of_range'); end if;
  select * into me from prime_player(r.code, r.round, p_player, r.level, r.started_at);
  if me.done then return json_build_object('ok', false, 'error', 'no_tries'); end if;
  if exists(select 1 from guesses where room_code = r.code and round = r.round and player_id = p_player and value = p_value) then
    return json_build_object('ok', false, 'error', 'repeat');
  end if;
  res := case when p_value < r.secret then 'low' when p_value > r.secret then 'high' else 'correct' end;
  insert into guesses(room_code, round, player_id, value, result) values (r.code, r.round, p_player, p_value, res);
  perform prime_finalize(r.code);
  return json_build_object('ok', true, 'result', res, 'tries_left', tries - me.tries - 1);
end $$;

create or replace function prime_rematch(p_code text, p_player uuid)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  update rooms set round = round + 1, status = 'ready', secret = null, winner = null,
    started_at = null, finished_at = null
    where code = p_code and status = 'finished' and p_player in (host_id, guest_id) and guest_id is not null;
  return found;
end $$;

create or replace function prime_leave_room(p_code text, p_player uuid)
returns void language plpgsql security definer set search_path = public as $$
declare r rooms%rowtype;
begin
  select * into r from rooms where code = p_code for update;
  if not found then return; end if;
  if r.host_id = p_player then
    update rooms set status = 'cancelled' where code = r.code;
  elsif r.guest_id = p_player then
    update rooms set guest_id = null, guest_name = null, status = 'waiting', secret = null,
      winner = null, started_at = null, finished_at = null, round = round + 1,
      expires_at = now() + interval '10 minutes'
      where code = r.code and status <> 'cancelled';
  end if;
end $$;

-- Everything one player is allowed to see about the room.
create or replace function prime_room_state(p_code text, p_player uuid)
returns json language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  role text;
  other uuid;
  me record; op record;
  my_guesses json;
  op_json json := null;
begin
  perform prime_finalize(p_code);
  select * into r from rooms where code = p_code;
  if not found then return json_build_object('exists', false); end if;
  if r.host_id = p_player then role := 'host'; other := r.guest_id;
  elsif r.guest_id = p_player then role := 'guest'; other := r.host_id;
  else return json_build_object('exists', true, 'member', false, 'status', r.status); end if;

  select * into me from prime_player(r.code, r.round, p_player, r.level, r.started_at);
  if other is not null then
    select * into op from prime_player(r.code, r.round, other, r.level, r.started_at);
    op_json := json_build_object('tries', op.tries, 'found', op.found, 'done', op.done, 'time_ms', op.time_ms, 'done_at', op.done_at);
  end if;
  select coalesce(json_agg(json_build_object('value', value, 'result', result) order by id), '[]'::json)
    into my_guesses from guesses where room_code = r.code and round = r.round and player_id = p_player;

  return json_build_object(
    'exists', true,
    'member', true,
    'code', r.code,
    'status', r.status,
    'level', r.level,
    'round', r.round,
    'role', role,
    'host_name', r.host_name,
    'guest_name', r.guest_name,
    'expires_at', r.expires_at,
    'server_now', now(),
    'me', json_build_object('tries', me.tries, 'found', me.found, 'done', me.done, 'time_ms', me.time_ms, 'done_at', me.done_at, 'guesses', my_guesses),
    'opponent', op_json,
    'secret', case when r.status = 'finished' then r.secret end,
    'winner', case when r.status = 'finished' then r.winner end
  );
end $$;

-- Only these are callable from the app (with the public "anon" key).
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function prime_create_room(uuid, text, text) to anon, authenticated;
grant execute on function prime_join_room(text, uuid, text) to anon, authenticated;
grant execute on function prime_set_level(text, uuid, text) to anon, authenticated;
grant execute on function prime_start_room(text, uuid) to anon, authenticated;
grant execute on function prime_submit_guess(text, uuid, int) to anon, authenticated;
grant execute on function prime_rematch(text, uuid) to anon, authenticated;
grant execute on function prime_leave_room(text, uuid) to anon, authenticated;
grant execute on function prime_room_state(text, uuid) to anon, authenticated;
