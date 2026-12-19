-- Prime Game: shared "Play with a friend" backend for every game in the app.
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- It is safe to run again (it replaces the functions and keeps the table).
--
-- One rooms table for all games. Each game keeps its own state in rooms.state (jsonb)
-- and has its own small set of SQL functions (guessing_* below). The hub_* functions
-- are the only ones the app can call; they hand the work to the right game.
--
-- Security model: rooms has row-level security ON with NO policies, so the app can
-- never read or write it directly. Everything goes through the SECURITY DEFINER
-- functions below, which only show a player what they are allowed to see
-- (for Guessing: never the secret number before the round is finished).
--
-- Adding a game: write <game>_init / _start / _reset / _set_options / _move /
-- _outcome / _view, add its id to hub_game_known, and add one line to each CASE
-- in the hub_* dispatch functions.

-- ---------- one-time clean-up of the old Prime-only backend ----------
drop function if exists prime_create_room(uuid, text, text);
drop function if exists prime_join_room(text, uuid, text);
drop function if exists prime_set_level(text, uuid, text);
drop function if exists prime_start_room(text, uuid);
drop function if exists prime_submit_guess(text, uuid, int);
drop function if exists prime_rematch(text, uuid);
drop function if exists prime_leave_room(text, uuid);
drop function if exists prime_room_state(text, uuid);
drop function if exists prime_finalize(text);
drop function if exists prime_player(text, int, uuid, text, timestamptz);
drop function if exists prime_level_max(text);
drop function if exists prime_level_tries(text);
drop function if exists prime_secure_int(int);
drop function if exists prime_clean_name(text);
drop table if exists guesses;
do $$
begin
  if exists (select 1 from information_schema.tables where table_schema = 'public' and table_name = 'rooms')
     and not exists (select 1 from information_schema.columns
                     where table_schema = 'public' and table_name = 'rooms' and column_name = 'game_id') then
    drop table rooms;
  end if;
end $$;

-- ---------- table ----------
create table if not exists rooms (
  code text primary key,                  -- 4 chars from 23456789ABCDEFGHJKMNPQRSTUVWXYZ
  game_id text not null,                  -- 'guessing' | ...
  status text not null default 'waiting'
    check (status in ('waiting', 'ready', 'playing', 'finished', 'cancelled')),
  host_id uuid not null,
  host_name text not null,
  guest_id uuid,
  guest_name text,
  state jsonb not null default '{}',      -- game-specific
  round int not null default 1,
  score jsonb not null default '{"host":0,"guest":0,"draws":0}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '10 minutes'
);
alter table rooms enable row level security;
revoke all on rooms from anon, authenticated;

-- ---------- shared helpers ----------

-- Secure random int in [1, n] (gen_random_uuid uses a cryptographic RNG).
create or replace function hub_secure_int(n int) returns int
language sql volatile set search_path = public, pg_catalog as $$
  select (('x' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))::bit(32)::bigint % n)::int + 1
$$;

create or replace function hub_clean_name(p text) returns text
language sql immutable set search_path = public, pg_catalog as $$
  select left(regexp_replace(btrim(coalesce(p, '')), '\s+', ' ', 'g'), 20)
$$;

-- =====================================================================
-- Guessing (game_id 'guessing'): both players guess the same secret number.
-- state = { level, secret, started_at, guesses: { host: [{v,r,t}], guest: [...] }, winner }
-- =====================================================================

create or replace function guessing_level_max(p text) returns int
language sql immutable set search_path = public, pg_catalog as $$
  select case p when 'easy' then 10 when 'medium' then 50 else 100 end
$$;

create or replace function guessing_level_tries(p text) returns int
language sql immutable set search_path = public, pg_catalog as $$
  select case p when 'easy' then 3 when 'medium' then 5 else 7 end
$$;

create or replace function guessing_init(p_options jsonb) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
declare lvl text := coalesce(p_options ->> 'level', 'easy');
begin
  if lvl not in ('easy', 'medium', 'hard') then lvl := 'easy'; end if;
  return jsonb_build_object('level', lvl);
end $$;

create or replace function guessing_start(p_state jsonb) returns jsonb
language plpgsql volatile set search_path = public, pg_catalog as $$
begin
  return jsonb_build_object(
    'level', p_state ->> 'level',
    'secret', hub_secure_int(guessing_level_max(p_state ->> 'level')),
    'started_at', now(),
    'guesses', jsonb_build_object('host', '[]'::jsonb, 'guest', '[]'::jsonb),
    'winner', null);
end $$;

create or replace function guessing_reset(p_state jsonb) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select jsonb_build_object('level', coalesce(p_state ->> 'level', 'easy'))
$$;

create or replace function guessing_set_options(p_state jsonb, p_options jsonb) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
begin
  if coalesce(p_options ->> 'level', '') not in ('easy', 'medium', 'hard') then return null; end if;
  return p_state || jsonb_build_object('level', p_options ->> 'level');
end $$;

-- One player's round: tries used, found?, ms to find, done?, when finished.
create or replace function guessing_player(p_state jsonb, p_role text) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
declare
  arr jsonb := coalesce(p_state -> 'guesses' -> p_role, '[]'::jsonb);
  n int := jsonb_array_length(coalesce(p_state -> 'guesses' -> p_role, '[]'::jsonb));
  hit jsonb;
  is_done boolean;
  ms bigint;
begin
  select e into hit from jsonb_array_elements(arr) e where e ->> 'r' = 'correct' limit 1;
  is_done := hit is not null or n >= guessing_level_tries(p_state ->> 'level');
  if hit is not null then
    ms := (extract(epoch from ((hit ->> 't')::timestamptz - (p_state ->> 'started_at')::timestamptz)) * 1000)::bigint;
  end if;
  return jsonb_build_object(
    'tries', n,
    'found', hit is not null,
    'done', is_done,
    'time_ms', ms,
    'done_at', case when is_done and n > 0 then arr -> (n - 1) ->> 't' end);
end $$;

-- returns { state?, reply }   reply: { ok, error? | result, tries_left }
create or replace function guessing_move(p_status text, p_state jsonb, p_role text, p_payload jsonb) returns jsonb
language plpgsql volatile set search_path = public, pg_catalog as $$
declare
  st jsonb := p_state;
  v int;
  me jsonb;
  arr jsonb;
  res text;
begin
  if p_status <> 'playing' then
    return jsonb_build_object('reply', jsonb_build_object('ok', false, 'error', 'not_playing'));
  end if;
  begin
    v := (p_payload ->> 'value')::int;
  exception when others then
    v := null;
  end;
  if v is null then
    return jsonb_build_object('reply', jsonb_build_object('ok', false, 'error', 'empty'));
  end if;
  if v < 1 or v > guessing_level_max(st ->> 'level') then
    return jsonb_build_object('reply', jsonb_build_object('ok', false, 'error', 'out_of_range'));
  end if;
  me := guessing_player(st, p_role);
  if (me ->> 'done')::boolean then
    return jsonb_build_object('reply', jsonb_build_object('ok', false, 'error', 'no_tries'));
  end if;
  arr := coalesce(st -> 'guesses' -> p_role, '[]'::jsonb);
  if exists (select 1 from jsonb_array_elements(arr) e where (e ->> 'v')::int = v) then
    return jsonb_build_object('reply', jsonb_build_object('ok', false, 'error', 'repeat'));
  end if;
  res := case when v < (st ->> 'secret')::int then 'low' when v > (st ->> 'secret')::int then 'high' else 'correct' end;
  st := jsonb_set(st, array['guesses', p_role],
                  arr || jsonb_build_array(jsonb_build_object('v', v, 'r', res, 't', clock_timestamp())));
  return jsonb_build_object(
    'state', st,
    'reply', jsonb_build_object('ok', true, 'result', res,
                                'tries_left', guessing_level_tries(st ->> 'level') - (me ->> 'tries')::int - 1));
end $$;

-- The round ends when both are done, or 60 s after the first one finished.
-- Returns host | guest | draw, or null while the round goes on.
create or replace function guessing_outcome(p_state jsonb) returns text
language plpgsql stable set search_path = public, pg_catalog as $$
declare
  h jsonb := guessing_player(p_state, 'host');
  g jsonb := guessing_player(p_state, 'guest');
  hd boolean := (h ->> 'done')::boolean;
  gd boolean := (g ->> 'done')::boolean;
  hf boolean := (h ->> 'found')::boolean;
  gf boolean := (g ->> 'found')::boolean;
begin
  if not (hd and gd) then
    if not ((hd and (h ->> 'done_at')::timestamptz < now() - interval '60 seconds')
         or (gd and (g ->> 'done_at')::timestamptz < now() - interval '60 seconds')) then
      return null;
    end if;
  end if;
  if hf and not gf then return 'host'; end if;
  if gf and not hf then return 'guest'; end if;
  if not hf and not gf then return 'draw'; end if;
  if (h ->> 'tries')::int <> (g ->> 'tries')::int then
    return case when (h ->> 'tries')::int < (g ->> 'tries')::int then 'host' else 'guest' end;
  end if;
  if (h ->> 'time_ms')::bigint = (g ->> 'time_ms')::bigint then return 'draw'; end if;
  return case when (h ->> 'time_ms')::bigint < (g ->> 'time_ms')::bigint then 'host' else 'guest' end;
end $$;

-- What one player may see. The secret only after the round is finished.
create or replace function guessing_view(p_status text, p_state jsonb, p_role text, p_has_guest boolean) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
declare
  other text := case p_role when 'host' then 'guest' else 'host' end;
  mine jsonb;
begin
  select coalesce(jsonb_agg(jsonb_build_object('value', (e ->> 'v')::int, 'result', e ->> 'r') order by i), '[]'::jsonb)
    into mine
    from jsonb_array_elements(coalesce(p_state -> 'guesses' -> p_role, '[]'::jsonb)) with ordinality as x(e, i);
  return jsonb_build_object(
    'level', p_state ->> 'level',
    'me', guessing_player(p_state, p_role) || jsonb_build_object('guesses', mine),
    'opponent', case when p_has_guest then guessing_player(p_state, other) end,
    'secret', case when p_status = 'finished' then (p_state ->> 'secret')::int end,
    'winner', case when p_status = 'finished' then p_state ->> 'winner' end);
end $$;

-- =====================================================================
-- Dispatch: one line per game in each CASE.
-- =====================================================================

create or replace function hub_game_known(p_game text) returns boolean
language sql immutable set search_path = public, pg_catalog as $$
  select p_game in ('guessing')
$$;

create or replace function hub_init(p_game text, p_options jsonb) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_init(p_options);
  end case;
end $$;

create or replace function hub_start_state(p_game text, p_state jsonb) returns jsonb
language plpgsql volatile set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_start(p_state);
  end case;
end $$;

create or replace function hub_reset_state(p_game text, p_state jsonb) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_reset(p_state);
  end case;
end $$;

create or replace function hub_options_state(p_game text, p_state jsonb, p_options jsonb) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_set_options(p_state, p_options);
  end case;
end $$;

create or replace function hub_move_state(p_game text, p_status text, p_state jsonb, p_role text, p_payload jsonb) returns jsonb
language plpgsql volatile set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_move(p_status, p_state, p_role, p_payload);
  end case;
end $$;

create or replace function hub_outcome(p_game text, p_state jsonb) returns text
language plpgsql stable set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_outcome(p_state);
  end case;
end $$;

create or replace function hub_view(p_game text, p_status text, p_state jsonb, p_role text, p_has_guest boolean) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_view(p_status, p_state, p_role, p_has_guest);
  end case;
end $$;

-- Ends a playing round once the game says it is over, and adds it to the room score.
create or replace function hub_finalize(p_code text) returns void
language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  w text;
  k text;
begin
  select * into r from rooms where code = p_code for update;
  if not found or r.status <> 'playing' then return; end if;
  w := hub_outcome(r.game_id, r.state);
  if w is null then return; end if;
  k := case w when 'draw' then 'draws' else w end;
  update rooms set
    status = 'finished',
    state = r.state || jsonb_build_object('winner', w),
    score = jsonb_set(r.score, array[k], to_jsonb(coalesce((r.score ->> k)::int, 0) + 1)),
    updated_at = now()
  where code = r.code;
end $$;

-- =====================================================================
-- Functions the app calls
-- =====================================================================

create or replace function hub_create_room(p_game text, p_player uuid, p_name text, p_options jsonb)
returns text language plpgsql security definer set search_path = public as $$
declare
  alphabet text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  c text;
  i int;
begin
  if not hub_game_known(p_game) then raise exception 'unknown game'; end if;
  if hub_clean_name(p_name) = '' then raise exception 'bad name'; end if;
  -- tidy up: rooms untouched for a day, and rooms nobody joined
  delete from rooms where updated_at < now() - interval '24 hours';
  delete from rooms where status in ('waiting', 'cancelled') and expires_at < now() - interval '1 hour';
  update rooms set status = 'cancelled', updated_at = now()
    where host_id = p_player and status in ('waiting', 'ready');
  loop
    c := '';
    for i in 1..4 loop
      c := c || substr(alphabet, hub_secure_int(length(alphabet)), 1);
    end loop;
    exit when not exists (select 1 from rooms where code = c);
  end loop;
  insert into rooms(code, game_id, host_id, host_name, state)
    values (c, p_game, p_player, hub_clean_name(p_name), hub_init(p_game, coalesce(p_options, '{}'::jsonb)));
  return c;
end $$;

-- returns { result: ok | not_found | full | expired | game_unknown, game_id? }
-- p_games: the games this copy of the app has, so an old app can say "Update Prime Game".
create or replace function hub_join_room(p_code text, p_player uuid, p_name text, p_games text[])
returns jsonb language plpgsql security definer set search_path = public as $$
declare r rooms%rowtype;
begin
  select * into r from rooms where code = upper(p_code) for update;
  if not found then return jsonb_build_object('result', 'not_found'); end if;
  if not (r.game_id = any(coalesce(p_games, '{}'))) then
    return jsonb_build_object('result', 'game_unknown', 'game_id', r.game_id);
  end if;
  if r.status = 'cancelled' then return jsonb_build_object('result', 'expired', 'game_id', r.game_id); end if;
  if r.host_id = p_player or r.guest_id = p_player then
    return jsonb_build_object('result', 'ok', 'game_id', r.game_id);
  end if;
  if r.guest_id is not null then return jsonb_build_object('result', 'full', 'game_id', r.game_id); end if;
  if r.expires_at < now() then return jsonb_build_object('result', 'expired', 'game_id', r.game_id); end if;
  if hub_clean_name(p_name) = '' then return jsonb_build_object('result', 'not_found'); end if;
  update rooms set guest_id = p_player, guest_name = hub_clean_name(p_name), status = 'ready',
    expires_at = now() + interval '24 hours', updated_at = now()
    where code = r.code;
  return jsonb_build_object('result', 'ok', 'game_id', r.game_id);
end $$;

-- Everything one player is allowed to see about the room.
create or replace function hub_room_state(p_code text, p_player uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  role text;
begin
  perform hub_finalize(p_code);
  select * into r from rooms where code = p_code;
  if not found then return jsonb_build_object('exists', false); end if;
  if r.host_id = p_player then role := 'host';
  elsif r.guest_id = p_player then role := 'guest';
  else return jsonb_build_object('exists', true, 'member', false, 'status', r.status, 'game_id', r.game_id);
  end if;
  return jsonb_build_object(
    'exists', true,
    'member', true,
    'code', r.code,
    'game_id', r.game_id,
    'status', r.status,
    'round', r.round,
    'role', role,
    'host_name', r.host_name,
    'guest_name', r.guest_name,
    'score', r.score,
    'expires_at', r.expires_at,
    'server_now', now(),
    'game', hub_view(r.game_id, r.status, r.state, role, r.guest_id is not null));
end $$;

create or replace function hub_set_options(p_code text, p_player uuid, p_options jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  st jsonb;
begin
  select * into r from rooms where code = p_code for update;
  if not found or r.host_id <> p_player or r.status not in ('waiting', 'ready') then return false; end if;
  st := hub_options_state(r.game_id, r.state, coalesce(p_options, '{}'::jsonb));
  if st is null then return false; end if;
  update rooms set state = st, updated_at = now() where code = r.code;
  return true;
end $$;

create or replace function hub_start(p_code text, p_player uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare r rooms%rowtype;
begin
  select * into r from rooms where code = p_code for update;
  if not found or r.host_id <> p_player or r.guest_id is null or r.status <> 'ready' then return false; end if;
  update rooms set status = 'playing', state = hub_start_state(r.game_id, r.state), updated_at = now()
    where code = r.code;
  return true;
end $$;

-- A move from one player. The game checks it; the reply goes back to that player only.
create or replace function hub_move(p_code text, p_player uuid, p_payload jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  role text;
  out jsonb;
begin
  select * into r from rooms where code = p_code for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'not_playing'); end if;
  if r.host_id = p_player then role := 'host';
  elsif r.guest_id = p_player then role := 'guest';
  else return jsonb_build_object('ok', false, 'error', 'not_playing');
  end if;
  out := hub_move_state(r.game_id, r.status, r.state, role, coalesce(p_payload, '{}'::jsonb));
  if out ? 'state' then
    update rooms set state = out -> 'state', updated_at = now() where code = r.code;
    perform hub_finalize(r.code);
  end if;
  return out -> 'reply';
end $$;

-- Rematch: back to the lobby with the same two players.
create or replace function hub_next_round(p_code text, p_player uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare r rooms%rowtype;
begin
  select * into r from rooms where code = p_code for update;
  if not found or r.status <> 'finished' or r.guest_id is null or p_player not in (r.host_id, r.guest_id) then
    return false;
  end if;
  update rooms set round = round + 1, status = 'ready', state = hub_reset_state(r.game_id, r.state), updated_at = now()
    where code = r.code;
  return true;
end $$;

create or replace function hub_leave_room(p_code text, p_player uuid)
returns void language plpgsql security definer set search_path = public as $$
declare r rooms%rowtype;
begin
  select * into r from rooms where code = p_code for update;
  if not found then return; end if;
  if r.host_id = p_player then
    update rooms set status = 'cancelled', updated_at = now() where code = r.code;
  elsif r.guest_id = p_player and r.status <> 'cancelled' then
    update rooms set guest_id = null, guest_name = null, status = 'waiting',
      state = hub_reset_state(r.game_id, r.state), round = round + 1,
      expires_at = now() + interval '10 minutes', updated_at = now()
      where code = r.code;
  end if;
end $$;

-- Only these are callable from the app (with the public "anon" key).
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function hub_create_room(text, uuid, text, jsonb) to anon, authenticated;
grant execute on function hub_join_room(text, uuid, text, text[]) to anon, authenticated;
grant execute on function hub_room_state(text, uuid) to anon, authenticated;
grant execute on function hub_set_options(text, uuid, jsonb) to anon, authenticated;
grant execute on function hub_start(text, uuid) to anon, authenticated;
grant execute on function hub_move(text, uuid, jsonb) to anon, authenticated;
grant execute on function hub_next_round(text, uuid) to anon, authenticated;
grant execute on function hub_leave_room(text, uuid) to anon, authenticated;
