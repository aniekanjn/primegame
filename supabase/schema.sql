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
  game_id text not null,                  -- 'guessing' | 'xo' | ...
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
-- XO (tic-tac-toe). state: { board: [9 x null|"X"|"O"], x_role: host|guest,
--   win_line: int[]|null, last: int|null, winner: host|guest|draw|null }
-- The host is X in round 1; sides swap every round. X always moves first.
-- =====================================================================

create or replace function xo_lines() returns int[][]
language sql immutable set search_path = public, pg_catalog as $$
  select array[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
$$;

create or replace function xo_empty_board() returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select '[null,null,null,null,null,null,null,null,null]'::jsonb
$$;

create or replace function xo_init(p_options jsonb) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select jsonb_build_object('board', xo_empty_board(), 'x_role', 'host', 'win_line', null, 'last', null, 'winner', null)
$$;

-- A fresh board; who is X stays as it is.
create or replace function xo_start(p_state jsonb) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select jsonb_build_object('board', xo_empty_board(),
    'x_role', case when p_state ->> 'x_role' = 'guest' then 'guest' else 'host' end,
    'win_line', null, 'last', null, 'winner', null)
$$;

-- Next round: swap who is X.
create or replace function xo_reset(p_state jsonb) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select jsonb_build_object('board', xo_empty_board(),
    'x_role', case when p_state ->> 'x_role' = 'host' then 'guest' else 'host' end,
    'win_line', null, 'last', null, 'winner', null)
$$;

create or replace function xo_set_options(p_state jsonb, p_options jsonb) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select p_state
$$;

-- X if both have played the same number of times, else O.
create or replace function xo_turn(p_board jsonb) returns text
language sql immutable set search_path = public, pg_catalog as $$
  select case when (select count(*) from jsonb_array_elements_text(p_board) e where e = 'X')
                 = (select count(*) from jsonb_array_elements_text(p_board) e where e = 'O')
              then 'X' else 'O' end
$$;

-- { mark, line } of a completed line, or null.
create or replace function xo_winner(p_board jsonb) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
declare
  ln int[];
  m text;
begin
  foreach ln slice 1 in array xo_lines() loop
    m := p_board ->> ln[1];
    if m is not null and m = p_board ->> ln[2] and m = p_board ->> ln[3] then
      return jsonb_build_object('mark', m, 'line', to_jsonb(ln));
    end if;
  end loop;
  return null;
end $$;

create or replace function xo_mark_of(p_state jsonb, p_role text) returns text
language sql immutable set search_path = public, pg_catalog as $$
  select case when p_state ->> 'x_role' = p_role then 'X' else 'O' end
$$;

-- returns { state?, reply }   reply: { ok } | { ok: false, error: not_playing | bad_index | not_your_turn | taken }
create or replace function xo_move(p_status text, p_state jsonb, p_role text, p_payload jsonb) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
declare
  b jsonb := coalesce(p_state -> 'board', xo_empty_board());
  i int;
  mark text;
  w jsonb;
begin
  if p_status <> 'playing' then
    return jsonb_build_object('reply', jsonb_build_object('ok', false, 'error', 'not_playing'));
  end if;
  begin
    i := (p_payload ->> 'index')::int;
  exception when others then
    i := null;
  end;
  if i is null or i < 0 or i > 8 then
    return jsonb_build_object('reply', jsonb_build_object('ok', false, 'error', 'bad_index'));
  end if;
  if xo_winner(b) is not null then
    return jsonb_build_object('reply', jsonb_build_object('ok', false, 'error', 'not_playing'));
  end if;
  mark := xo_mark_of(p_state, p_role);
  if xo_turn(b) <> mark then
    return jsonb_build_object('reply', jsonb_build_object('ok', false, 'error', 'not_your_turn'));
  end if;
  if jsonb_typeof(b -> i) <> 'null' then
    return jsonb_build_object('reply', jsonb_build_object('ok', false, 'error', 'taken'));
  end if;
  b := jsonb_set(b, array[i::text], to_jsonb(mark));
  w := xo_winner(b);
  return jsonb_build_object(
    'state', p_state || jsonb_build_object('board', b, 'last', i, 'win_line', w -> 'line'),
    'reply', jsonb_build_object('ok', true));
end $$;

-- host | guest | draw once the round is over, else null.
create or replace function xo_outcome(p_state jsonb) returns text
language plpgsql immutable set search_path = public, pg_catalog as $$
declare
  b jsonb := coalesce(p_state -> 'board', xo_empty_board());
  w jsonb := xo_winner(b);
begin
  if w is not null then
    return case when w ->> 'mark' = 'X' then p_state ->> 'x_role'
                else case when p_state ->> 'x_role' = 'host' then 'guest' else 'host' end end;
  end if;
  if not exists (select 1 from jsonb_array_elements(b) e where jsonb_typeof(e) = 'null') then return 'draw'; end if;
  return null;
end $$;

-- Both players see the whole board (nothing is secret in XO).
create or replace function xo_view(p_status text, p_state jsonb, p_role text, p_has_guest boolean) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select jsonb_build_object(
    'board', coalesce(p_state -> 'board', xo_empty_board()),
    'turn', xo_turn(coalesce(p_state -> 'board', xo_empty_board())),
    'my_mark', xo_mark_of(p_state, p_role),
    'win_line', p_state -> 'win_line',
    'last', p_state -> 'last',
    'winner', case when p_status = 'finished' then p_state ->> 'winner' end)
$$;

-- =====================================================================
-- Walls: race your piece to the far row; on your turn move one square or drop a wall.
-- Same rules as src/games/walls/logic.ts. The host is side a (lavender), starts on the
-- bottom row and races to row 0; the guest is side b. Walls are [row, col, 'h'|'v'].
-- state: { n, pos: {a: [r,c], b: [r,c]}, walls: [...], left: {a,b}, turns: {a,b},
--          turn: 'a'|'b', first: 'a'|'b', won: 'a'|'b'|null, last: {side, kind}|null }
-- =====================================================================

create or replace function walls_size(p jsonb) returns int
language sql immutable set search_path = public, pg_catalog as $$
  select case when p ->> 'n' in ('5', '9') then (p ->> 'n')::int else 7 end
$$;

create or replace function walls_new(n int, first text) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select jsonb_build_object(
    'n', n,
    'pos', jsonb_build_object('a', jsonb_build_array(n - 1, n / 2), 'b', jsonb_build_array(0, n / 2)),
    'walls', '[]'::jsonb,
    'left', jsonb_build_object('a', case n when 5 then 4 when 9 then 10 else 6 end,
                               'b', case n when 5 then 4 when 9 then 10 else 6 end),
    'turns', jsonb_build_object('a', 0, 'b', 0),
    'turn', first, 'first', first, 'won', null, 'last', null)
$$;

create or replace function walls_init(p_options jsonb) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select walls_new(walls_size(p_options), 'a')
$$;

-- A fresh board of the same size; who goes first stays as it is.
create or replace function walls_start(p_state jsonb) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select walls_new(walls_size(p_state), case when p_state ->> 'first' = 'b' then 'b' else 'a' end)
$$;

-- Next round: the other player goes first.
create or replace function walls_reset(p_state jsonb) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select walls_new(walls_size(p_state), case when p_state ->> 'first' = 'a' then 'b' else 'a' end)
$$;

-- The host can change the board size before the friend joins.
create or replace function walls_set_options(p_state jsonb, p_options jsonb) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select case when p_options ? 'n' then walls_new(walls_size(p_options), coalesce(p_state ->> 'first', 'a')) else p_state end
$$;

create or replace function walls_side(p_role text) returns text
language sql immutable set search_path = public, pg_catalog as $$
  select case when p_role = 'host' then 'a' else 'b' end
$$;

create or replace function walls_keys(p_walls jsonb) returns text[]
language sql immutable set search_path = public, pg_catalog as $$
  select coalesce(array_agg((w ->> 0) || ',' || (w ->> 1) || ',' || (w ->> 2)), '{}')
  from jsonb_array_elements(coalesce(p_walls, '[]'::jsonb)) w
$$;

-- Is the step from (r, c) by (dr, dc) blocked by a wall?
create or replace function walls_blocked(ws text[], r int, c int, dr int, dc int) returns boolean
language sql immutable set search_path = public, pg_catalog as $$
  select case
    when dr = 1 then (r || ',' || c || ',h') = any(ws) or (r || ',' || (c - 1) || ',h') = any(ws)
    when dr = -1 then ((r - 1) || ',' || c || ',h') = any(ws) or ((r - 1) || ',' || (c - 1) || ',h') = any(ws)
    when dc = 1 then (r || ',' || c || ',v') = any(ws) or ((r - 1) || ',' || c || ',v') = any(ws)
    else (r || ',' || (c - 1) || ',v') = any(ws) or ((r - 1) || ',' || (c - 1) || ',v') = any(ws)
  end
$$;

-- Can a piece at (r0, c0) still reach row `goal`? (breadth-first search, ignores the other piece)
create or replace function walls_can_reach(n int, ws text[], r0 int, c0 int, goal int) returns boolean
language plpgsql immutable set search_path = public, pg_catalog as $$
declare
  seen boolean[] := array_fill(false, array[n * n]);
  q int[] := array[r0 * n + c0];
  h int := 1;
  cur int; r int; c int; nr int; nc int; k int; d int;
  drs int[] := array[1, -1, 0, 0];
  dcs int[] := array[0, 0, 1, -1];
begin
  if r0 = goal then return true; end if;
  seen[r0 * n + c0 + 1] := true;
  while h <= array_length(q, 1) loop
    cur := q[h];
    h := h + 1;
    r := cur / n;
    c := cur % n;
    for d in 1..4 loop
      nr := r + drs[d];
      nc := c + dcs[d];
      continue when nr < 0 or nc < 0 or nr >= n or nc >= n;
      continue when walls_blocked(ws, r, c, drs[d], dcs[d]);
      k := nr * n + nc;
      continue when seen[k + 1];
      if nr = goal then return true; end if;
      seen[k + 1] := true;
      q := q || k;
    end loop;
  end loop;
  return false;
end $$;

-- Can the piece at (mr, mc) move to (tr, tc)? One step, a hop over the other piece at
-- (or, oc), or a diagonal hop when a wall or the edge is behind it.
create or replace function walls_can_move(n int, ws text[], mr int, mc int, orr int, oc int, tr int, tc int)
returns boolean language plpgsql immutable set search_path = public, pg_catalog as $$
declare
  d int; dr int; dc int; r int; c int; s int; sr int; sc int;
  drs int[] := array[1, -1, 0, 0];
  dcs int[] := array[0, 0, 1, -1];
begin
  if tr < 0 or tc < 0 or tr >= n or tc >= n then return false; end if;
  for d in 1..4 loop
    dr := drs[d];
    dc := dcs[d];
    r := mr + dr;
    c := mc + dc;
    continue when r < 0 or c < 0 or r >= n or c >= n or walls_blocked(ws, mr, mc, dr, dc);
    if r = orr and c = oc then
      if r + dr >= 0 and c + dc >= 0 and r + dr < n and c + dc < n and not walls_blocked(ws, r, c, dr, dc) then
        if tr = r + dr and tc = c + dc then return true; end if;
      else
        for s in 1..2 loop
          sr := case when dr <> 0 then 0 when s = 1 then 1 else -1 end;
          sc := case when dr <> 0 then (case when s = 1 then 1 else -1 end) else 0 end;
          if tr = r + sr and tc = c + sc and not walls_blocked(ws, r, c, sr, sc)
             and not (tr = mr and tc = mc) then return true; end if;
        end loop;
      end if;
    elsif tr = r and tc = c then
      return true;
    end if;
  end loop;
  return false;
end $$;

-- returns { state?, reply }   reply: { ok } | { ok: false, error: not_playing | not_your_turn | bad_move
--                                              | no_walls | off_board | taken | overlap | closes }
create or replace function walls_move(p_status text, p_state jsonb, p_role text, p_payload jsonb) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
declare
  me text := walls_side(p_role);
  them text := case when walls_side(p_role) = 'a' then 'b' else 'a' end;
  n int := walls_size(p_state);
  ws text[] := walls_keys(p_state -> 'walls');
  mr int := (p_state -> 'pos' -> me ->> 0)::int;
  mc int := (p_state -> 'pos' -> me ->> 1)::int;
  orr int := (p_state -> 'pos' -> them ->> 0)::int;
  oc int := (p_state -> 'pos' -> them ->> 1)::int;
  goal int := case when walls_side(p_role) = 'a' then 0 else walls_size(p_state) - 1 end;
  r int; c int; o text; won boolean; nws text[];
  st jsonb;
  fail jsonb := jsonb_build_object('ok', false);
begin
  if p_status <> 'playing' or p_state ->> 'won' is not null then
    return jsonb_build_object('reply', fail || '{"error":"not_playing"}');
  end if;
  if p_state ->> 'turn' <> me then
    return jsonb_build_object('reply', fail || '{"error":"not_your_turn"}');
  end if;
  begin
    if p_payload ->> 'kind' = 'move' then
      r := (p_payload -> 'to' ->> 0)::int;
      c := (p_payload -> 'to' ->> 1)::int;
    else
      r := (p_payload -> 'wall' ->> 0)::int;
      c := (p_payload -> 'wall' ->> 1)::int;
      o := p_payload -> 'wall' ->> 2;
    end if;
  exception when others then
    r := null;
  end;
  if r is null or c is null then
    return jsonb_build_object('reply', fail || '{"error":"bad_move"}');
  end if;

  if p_payload ->> 'kind' = 'move' then
    if not walls_can_move(n, ws, mr, mc, orr, oc, r, c) then
      return jsonb_build_object('reply', fail || '{"error":"bad_move"}');
    end if;
    won := r = goal;
    st := p_state || jsonb_build_object(
      'pos', jsonb_set(p_state -> 'pos', array[me], jsonb_build_array(r, c)),
      'turns', jsonb_set(p_state -> 'turns', array[me], to_jsonb((p_state -> 'turns' ->> me)::int + 1)),
      'turn', case when won then me else them end,
      'won', case when won then to_jsonb(me) else 'null'::jsonb end,
      'last', jsonb_build_object('side', me, 'kind', 'move'));
    return jsonb_build_object('state', st, 'reply', jsonb_build_object('ok', true));
  end if;

  if p_payload ->> 'kind' <> 'wall' then
    return jsonb_build_object('reply', fail || '{"error":"bad_move"}');
  end if;
  if (p_state -> 'left' ->> me)::int <= 0 then
    return jsonb_build_object('reply', fail || '{"error":"no_walls"}');
  end if;
  if r < 0 or c < 0 or r > n - 2 or c > n - 2 or o is null or o not in ('h', 'v') then
    return jsonb_build_object('reply', fail || '{"error":"off_board"}');
  end if;
  if (r || ',' || c || ',h') = any(ws) or (r || ',' || c || ',v') = any(ws) then
    return jsonb_build_object('reply', fail || '{"error":"taken"}');
  end if;
  if (o = 'h' and ((r || ',' || (c - 1) || ',h') = any(ws) or (r || ',' || (c + 1) || ',h') = any(ws)))
     or (o = 'v' and (((r - 1) || ',' || c || ',v') = any(ws) or ((r + 1) || ',' || c || ',v') = any(ws))) then
    return jsonb_build_object('reply', fail || '{"error":"overlap"}');
  end if;
  nws := ws || (r || ',' || c || ',' || o);
  if not walls_can_reach(n, nws, (p_state -> 'pos' -> 'a' ->> 0)::int, (p_state -> 'pos' -> 'a' ->> 1)::int, 0)
     or not walls_can_reach(n, nws, (p_state -> 'pos' -> 'b' ->> 0)::int, (p_state -> 'pos' -> 'b' ->> 1)::int, n - 1) then
    return jsonb_build_object('reply', fail || '{"error":"closes"}');
  end if;
  st := p_state || jsonb_build_object(
    'walls', (p_state -> 'walls') || jsonb_build_array(jsonb_build_array(r, c, o)),
    'left', jsonb_set(p_state -> 'left', array[me], to_jsonb((p_state -> 'left' ->> me)::int - 1)),
    'turns', jsonb_set(p_state -> 'turns', array[me], to_jsonb((p_state -> 'turns' ->> me)::int + 1)),
    'turn', them,
    'last', jsonb_build_object('side', me, 'kind', 'wall'));
  return jsonb_build_object('state', st, 'reply', jsonb_build_object('ok', true));
end $$;

-- host | guest once someone has made it across, else null.
create or replace function walls_outcome(p_state jsonb) returns text
language sql immutable set search_path = public, pg_catalog as $$
  select case p_state ->> 'won' when 'a' then 'host' when 'b' then 'guest' end
$$;

-- Both players see everything (nothing is secret in Walls).
create or replace function walls_view(p_status text, p_state jsonb, p_role text, p_has_guest boolean) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select jsonb_build_object(
    'n', walls_size(p_state),
    'pos', p_state -> 'pos',
    'walls', coalesce(p_state -> 'walls', '[]'::jsonb),
    'left', p_state -> 'left',
    'turns', p_state -> 'turns',
    'turn', p_state ->> 'turn',
    'won', p_state ->> 'won',
    'last', p_state -> 'last',
    'my_side', walls_side(p_role),
    'winner', case when p_status = 'finished' then p_state ->> 'winner' end)
$$;

-- =====================================================================
-- Dispatch: one line per game in each CASE.
-- =====================================================================

create or replace function hub_game_known(p_game text) returns boolean
language sql immutable set search_path = public, pg_catalog as $$
  select p_game in ('guessing', 'xo', 'walls')
$$;

-- Games that skip the lobby: the round starts as soon as the friend joins, and again on "Next round".
create or replace function hub_auto_start(p_game text) returns boolean
language sql immutable set search_path = public, pg_catalog as $$
  select p_game in ('xo', 'walls')
$$;

create or replace function hub_init(p_game text, p_options jsonb) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_init(p_options);
    when 'xo' then return xo_init(p_options);
    when 'walls' then return walls_init(p_options);
  end case;
end $$;

create or replace function hub_start_state(p_game text, p_state jsonb) returns jsonb
language plpgsql volatile set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_start(p_state);
    when 'xo' then return xo_start(p_state);
    when 'walls' then return walls_start(p_state);
  end case;
end $$;

create or replace function hub_reset_state(p_game text, p_state jsonb) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_reset(p_state);
    when 'xo' then return xo_reset(p_state);
    when 'walls' then return walls_reset(p_state);
  end case;
end $$;

create or replace function hub_options_state(p_game text, p_state jsonb, p_options jsonb) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_set_options(p_state, p_options);
    when 'xo' then return xo_set_options(p_state, p_options);
    when 'walls' then return walls_set_options(p_state, p_options);
  end case;
end $$;

create or replace function hub_move_state(p_game text, p_status text, p_state jsonb, p_role text, p_payload jsonb) returns jsonb
language plpgsql volatile set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_move(p_status, p_state, p_role, p_payload);
    when 'xo' then return xo_move(p_status, p_state, p_role, p_payload);
    when 'walls' then return walls_move(p_status, p_state, p_role, p_payload);
  end case;
end $$;

create or replace function hub_outcome(p_game text, p_state jsonb) returns text
language plpgsql stable set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_outcome(p_state);
    when 'xo' then return xo_outcome(p_state);
    when 'walls' then return walls_outcome(p_state);
  end case;
end $$;

create or replace function hub_view(p_game text, p_status text, p_state jsonb, p_role text, p_has_guest boolean) returns jsonb
language plpgsql immutable set search_path = public, pg_catalog as $$
begin
  case p_game
    when 'guessing' then return guessing_view(p_status, p_state, p_role, p_has_guest);
    when 'xo' then return xo_view(p_status, p_state, p_role, p_has_guest);
    when 'walls' then return walls_view(p_status, p_state, p_role, p_has_guest);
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
  update rooms set guest_id = p_player, guest_name = hub_clean_name(p_name),
    status = case when hub_auto_start(r.game_id) then 'playing' else 'ready' end,
    state = case when hub_auto_start(r.game_id) then hub_start_state(r.game_id, r.state) else r.state end,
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
  update rooms set round = round + 1,
    status = case when hub_auto_start(r.game_id) then 'playing' else 'ready' end,
    state = case when hub_auto_start(r.game_id)
                 then hub_start_state(r.game_id, hub_reset_state(r.game_id, r.state))
                 else hub_reset_state(r.game_id, r.state) end,
    updated_at = now()
    where code = r.code;
  return true;
end $$;

-- hub_leave_room: see "Live games" below.

-- =====================================================================
-- Founder stats: who plays, who is online, what gets played.
--
-- The app sends two things, both through SECURITY DEFINER functions:
--   stats_ping  when the app opens and about once a minute while it is open
--               (name, avatar, where they are, the totals kept on the phone)
--   stats_play  after every finished game
-- players and plays have row-level security ON with NO policies, so nobody can
-- read them with the public key. Only founder_stats(passcode) returns them.
-- The passcode is stored as a bcrypt hash in founder_auth (set it from the
-- SQL editor, see the README), and 10 wrong tries lock it for 15 minutes.
-- =====================================================================
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table if not exists players (
  id uuid primary key,
  name text not null default '',
  avatar int not null default 0,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  sessions int not null default 1,
  installed boolean not null default false,
  place text,                               -- 'home' | 'guessing' | 'xo' | ...
  lifetime jsonb not null default '{}'      -- totals kept on the phone
);
create index if not exists players_last_seen on players(last_seen desc);

create table if not exists plays (
  id bigint generated always as identity primary key,
  player_id uuid not null references players(id) on delete cascade,
  game_id text not null,
  mode text not null check (mode in ('solo', 'computer', 'friend', 'phone')),
  result text not null check (result in ('win', 'lose', 'draw')),
  level text,
  tries int,
  created_at timestamptz not null default now()
);
create index if not exists plays_created on plays(created_at desc);
create index if not exists plays_player on plays(player_id);

create table if not exists founder_auth (
  id int primary key default 1 check (id = 1),
  pass_hash text not null
);
create table if not exists founder_fails (at timestamptz not null default now());

alter table players enable row level security;
alter table plays enable row level security;
alter table founder_auth enable row level security;
alter table founder_fails enable row level security;
revoke all on players, plays, founder_auth, founder_fails from anon, authenticated;

-- Keep only small, known numbers from the phone's totals.
create or replace function stats_clean_lifetime(p jsonb) returns jsonb
language sql immutable set search_path = public, pg_catalog as $$
  select coalesce(jsonb_object_agg(g, jsonb_build_object(
           'played', least(greatest(coalesce((p -> g ->> 'played')::int, 0), 0), 1000000),
           'won',    least(greatest(coalesce((p -> g ->> 'won')::int, 0), 0), 1000000),
           'lost',   least(greatest(coalesce((p -> g ->> 'lost')::int, 0), 0), 1000000),
           'draws',  least(greatest(coalesce((p -> g ->> 'draws')::int, 0), 0), 1000000),
           'best',   least(greatest(coalesce((p -> g ->> 'best')::int, 0), 0), 1000),
           'streak', least(greatest(coalesce((p -> g ->> 'streak')::int, 0), 0), 1000000))),
         '{}'::jsonb)
  from jsonb_object_keys(case when jsonb_typeof(p) = 'object' then p else '{}'::jsonb end) g
  where hub_game_known(g) and jsonb_typeof(p -> g) = 'object'
$$;

create or replace function stats_touch(p_player uuid, p_name text, p_avatar int)
returns void language plpgsql security definer set search_path = public as $$
begin
  insert into players(id, name, avatar) values (p_player, hub_clean_name(p_name), least(greatest(coalesce(p_avatar, 0), 0), 5))
  on conflict (id) do update set
    -- once a player has a username, that is their name everywhere
    name = case when players.username is not null then players.username
                when hub_clean_name(p_name) = '' then players.name else hub_clean_name(p_name) end,
    avatar = excluded.avatar,
    sessions = players.sessions + case when players.last_seen < now() - interval '30 minutes' then 1 else 0 end,
    last_seen = now();
end $$;

-- p_build: which version of the app the phone runs (to see that updates arrive).
alter table players add column if not exists build text;
drop function if exists stats_ping(uuid, text, int, text, boolean, jsonb);
create or replace function stats_ping(p_player uuid, p_name text, p_avatar int, p_place text,
                                      p_installed boolean, p_lifetime jsonb, p_build text default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_player is null then return; end if;
  perform stats_touch(p_player, p_name, p_avatar);
  update players set
    place = case when p_place ~ '^[a-z-]{1,20}$' then p_place else null end,
    installed = coalesce(p_installed, false) or installed,
    build = case when p_build ~ '^[A-Za-z0-9:T-]{1,20}$' then p_build else build end,
    lifetime = case when p_lifetime is null then lifetime else stats_clean_lifetime(p_lifetime) end
  where id = p_player;
end $$;

create or replace function stats_play(p_player uuid, p_name text, p_avatar int, p_game text, p_mode text,
                                      p_result text, p_level text, p_tries int)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_player is null or not hub_game_known(p_game)
     or p_mode not in ('solo', 'computer', 'friend', 'phone')
     or p_result not in ('win', 'lose', 'draw') then
    return;
  end if;
  perform stats_touch(p_player, p_name, p_avatar);
  -- a real game takes a few seconds; ignore floods
  if (select count(*) from plays where player_id = p_player and created_at > now() - interval '10 seconds') >= 4 then
    return;
  end if;
  insert into plays(player_id, game_id, mode, result, level, tries)
    values (p_player, p_game, p_mode, p_result,
            case when p_level ~ '^[a-z]{1,10}$' then p_level else null end,
            case when p_tries between 0 and 100 then p_tries else null end);
end $$;

create or replace function founder_check(p_pass text) returns text
language plpgsql security definer set search_path = public as $$
declare h text;
begin
  delete from founder_fails where at < now() - interval '1 day';
  if (select count(*) from founder_fails where at > now() - interval '15 minutes') >= 10 then
    return 'locked';
  end if;
  select pass_hash into h from founder_auth where id = 1;
  if h is null then return 'unset'; end if;
  if p_pass is not null and extensions.crypt(p_pass, h) = h then return 'ok'; end if;
  insert into founder_fails default values;
  return 'wrong';
end $$;

create or replace function founder_change_pass(p_old text, p_new text) returns text
language plpgsql security definer set search_path = public as $$
declare c text := founder_check(p_old);
begin
  if c <> 'ok' then return c; end if;
  if length(coalesce(p_new, '')) < 8 then return 'short'; end if;
  update founder_auth set pass_hash = extensions.crypt(p_new, extensions.gen_salt('bf', 10)) where id = 1;
  return 'ok';
end $$;

-- Everything the founder dashboard shows, in one call. p_tz: the viewer's time
-- zone (e.g. 'Africa/Lagos') so "today" and the daily bars match their clock.
create or replace function founder_stats(p_pass text, p_tz text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  c text := founder_check(p_pass);
  tz text := 'UTC';
  today date;
  res jsonb;
begin
  if c <> 'ok' then return jsonb_build_object('error', c); end if;
  if exists (select 1 from pg_timezone_names where name = p_tz) then tz := p_tz; end if;
  today := (now() at time zone tz)::date;

  with p as (
    select pl.*,
      coalesce((pl.lifetime -> 'guessing' ->> 'played')::int, 0) + coalesce((pl.lifetime -> 'xo' ->> 'played')::int, 0)
        + coalesce((pl.lifetime -> 'walls' ->> 'played')::int, 0) as l_played,
      coalesce((pl.lifetime -> 'guessing' ->> 'won')::int, 0) + coalesce((pl.lifetime -> 'xo' ->> 'won')::int, 0)
        + coalesce((pl.lifetime -> 'walls' ->> 'won')::int, 0) as l_won,
      (select count(*) from plays x where x.player_id = pl.id) as t_played,
      (select count(*) from plays x where x.player_id = pl.id and x.result = 'win') as t_won,
      (select x.game_id from plays x where x.player_id = pl.id group by x.game_id order by count(*) desc limit 1) as fav
    from players pl
  ), ranked as (
    select p.*, greatest(l_played, t_played) as played, greatest(l_won, t_won) as won from p
  ), days as (
    select d::date as day from generate_series(today - 13, today, interval '1 day') d
  )
  select jsonb_build_object(
    'tz', tz,
    'server_now', now(),
    'players', (select jsonb_build_object(
        'total', count(*),
        'new_today', count(*) filter (where (first_seen at time zone tz)::date = today),
        'new_7d', count(*) filter (where (first_seen at time zone tz)::date > today - 7),
        'active_today', count(*) filter (where (last_seen at time zone tz)::date = today),
        'active_7d', count(*) filter (where (last_seen at time zone tz)::date > today - 7),
        'installed', count(*) filter (where installed)) from players),
    'online', coalesce((select jsonb_agg(jsonb_build_object('name', name, 'avatar', avatar, 'place', place, 'last_seen', last_seen)
                         order by last_seen desc)
                        from players where last_seen > now() - interval '2 minutes'), '[]'::jsonb),
    'plays', (select jsonb_build_object(
        'total', count(*),
        'today', count(*) filter (where (created_at at time zone tz)::date = today),
        'last_7d', count(*) filter (where (created_at at time zone tz)::date > today - 7),
        'guessing', count(*) filter (where game_id = 'guessing'),
        'xo', count(*) filter (where game_id = 'xo'),
        'walls', count(*) filter (where game_id = 'walls'),
        'solo', count(*) filter (where mode = 'solo'),
        'computer', count(*) filter (where mode = 'computer'),
        'friend', count(*) filter (where mode = 'friend'),
        'phone', count(*) filter (where mode = 'phone')) from plays),
    'days', (select jsonb_agg(jsonb_build_object(
        'day', days.day,
        'plays', (select count(*) from plays x where (x.created_at at time zone tz)::date = days.day),
        'guessing', (select count(*) from plays x where x.game_id = 'guessing' and (x.created_at at time zone tz)::date = days.day),
        'xo', (select count(*) from plays x where x.game_id = 'xo' and (x.created_at at time zone tz)::date = days.day),
        'walls', (select count(*) from plays x where x.game_id = 'walls' and (x.created_at at time zone tz)::date = days.day),
        'players', (select count(distinct x.player_id) from plays x where (x.created_at at time zone tz)::date = days.day),
        'new_players', (select count(*) from players y where (y.first_seen at time zone tz)::date = days.day))
        order by days.day) from days),
    'top', coalesce((select jsonb_agg(t) from (
        select name, avatar, played, won, fav, last_seen,
               greatest(coalesce((lifetime -> 'guessing' ->> 'streak')::int, 0), coalesce((lifetime -> 'xo' ->> 'streak')::int, 0),
                        coalesce((lifetime -> 'walls' ->> 'streak')::int, 0)) as streak
        from ranked where played > 0 order by played desc, won desc limit 10) t), '[]'::jsonb),
    'recent', coalesce((select jsonb_agg(t) from (
        select pl.name, pl.avatar, x.game_id, x.mode, x.result, x.level, x.tries, x.created_at
        from plays x join players pl on pl.id = x.player_id order by x.created_at desc limit 20) t), '[]'::jsonb),
    'rooms', coalesce((select jsonb_agg(t) from (
        select code, game_id, status, host_name, guest_name, round, score, updated_at from rooms
        where status in ('ready', 'playing') and guest_id is not null and updated_at > now() - interval '15 minutes'
        order by updated_at desc limit 20) t), '[]'::jsonb),
    'all', coalesce((select jsonb_agg(t) from (
        select name, avatar, played, won, fav, first_seen, last_seen, sessions, installed
        from ranked order by last_seen desc limit 300) t), '[]'::jsonb),
    'push', (select jsonb_build_object('phones', count(*), 'last_sent', (select max(sent_at) from push_sends)) from push_subs)
  ) into res;
  return res;
end $$;

-- =====================================================================
-- "Notify me when a new game is here": phones that said yes, for one push to
-- everyone when a new game is released. The app only adds or removes its own
-- subscription; the list is read by the notify-all edge function (service role)
-- after it checks the founder passcode with founder_push_list.
-- =====================================================================
create table if not exists push_subs (
  endpoint text primary key,
  player_id uuid,
  sub jsonb not null,
  created_at timestamptz not null default now()
);
create table if not exists push_sends (
  id bigint generated always as identity primary key,
  title text not null,
  body text not null,
  phones int not null,
  sent_at timestamptz not null default now()
);
alter table push_subs enable row level security;
alter table push_sends enable row level security;
-- The private half of the push signing key (VAPID). Its public half is in src/app/notify.ts.
-- Set once from the SQL editor:  insert into push_keys(id, public_key, private_key) values (1, '…', '…');
create table if not exists push_keys (
  id int primary key check (id = 1),
  public_key text not null,
  private_key text not null
);
alter table push_subs enable row level security;
alter table push_keys enable row level security;
revoke all on push_subs, push_sends, push_keys from anon, authenticated;

create or replace function push_subscribe(p_player uuid, p_sub jsonb) returns boolean
language plpgsql security definer set search_path = public as $$
declare e text := p_sub ->> 'endpoint';
begin
  if e is null or e !~ '^https://' or length(e) > 1000 or length(p_sub::text) > 4000
     or (p_sub -> 'keys' ->> 'p256dh') is null or (p_sub -> 'keys' ->> 'auth') is null then
    return false;
  end if;
  insert into push_subs(endpoint, player_id, sub)
    values (e, p_player, jsonb_build_object('endpoint', e, 'keys', jsonb_build_object(
      'p256dh', left(p_sub -> 'keys' ->> 'p256dh', 200), 'auth', left(p_sub -> 'keys' ->> 'auth', 100))))
  on conflict (endpoint) do update set player_id = excluded.player_id, sub = excluded.sub;
  return true;
end $$;

create or replace function push_unsubscribe(p_endpoint text) returns void
language sql security definer set search_path = public as $$
  delete from push_subs where endpoint = p_endpoint
$$;

-- For the notify-all edge function only: the subscriptions, if the passcode is right.
create or replace function founder_push_list(p_pass text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c text := founder_check(p_pass);
begin
  if c <> 'ok' then return jsonb_build_object('error', c); end if;
  return jsonb_build_object(
    'subs', coalesce((select jsonb_agg(sub) from push_subs), '[]'::jsonb),
    'vapid', (select jsonb_build_object('public', public_key, 'private', private_key) from push_keys where id = 1));
end $$;

-- For the notify-all edge function only: forget phones that said "gone", and log the send.
create or replace function founder_push_done(p_title text, p_body text, p_sent int, p_gone text[]) returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from push_subs where endpoint = any(coalesce(p_gone, '{}'));
  insert into push_sends(title, body, phones) values (left(p_title, 100), left(p_body, 300), greatest(coalesce(p_sent, 0), 0));
end $$;

-- =====================================================================
-- Points, the daily streak, friends and leaderboards (spec Part 5).
--
-- points_for(...) is the same table as src/games/points.ts. stats_play works
-- the points out here, so a phone can only say what happened, never how many
-- points it earned. Each player gets at most 700 game points an hour.
-- streak_claim(...) stores one row per player per local day. friends gets a
-- pair of rows whenever an online room game ends. leaderboard(...) returns
-- first names and avatars only, never ids. All tables are locked to the
-- public key; only these functions read them.
-- =====================================================================
alter table plays add column if not exists points int not null default 0;
alter table plays add column if not exists tries_left int;
alter table plays add column if not exists walls_left int;
alter table plays add column if not exists moves int;
alter table plays add column if not exists room_code text;
-- false: an online win the room's server score doesn't back up (it doesn't count for the challenge)
alter table plays add column if not exists verified boolean not null default true;
-- which app sent the game, and when it was played on the phone (a game can be sent later).
-- The challenge counts only games from the current app (build set), played inside it.
alter table plays add column if not exists build text;
alter table plays add column if not exists played_at timestamptz;
create index if not exists plays_player_created on plays(player_id, created_at desc);

create table if not exists streak_days (
  player_id uuid not null references players(id) on delete cascade,
  day date not null,
  streak int not null,
  points int not null,
  bonus int not null default 0,
  created_at timestamptz not null default now(),
  primary key (player_id, day)
);
create index if not exists streak_days_day on streak_days(day);

create table if not exists friends (
  player_id uuid not null references players(id) on delete cascade,
  friend_id uuid not null references players(id) on delete cascade,
  since timestamptz not null default now(),
  primary key (player_id, friend_id)
);

alter table streak_days enable row level security;
alter table friends enable row level security;
revoke all on streak_days, friends from anon, authenticated;

create or replace function points_for(p_game text, p_mode text, p_result text, p_level text,
                                      p_tries_left int, p_walls_left int, p_moves int)
returns int language plpgsql immutable set search_path = public, pg_catalog as $$
declare
  lv text := case when p_level in ('easy', 'medium', 'hard') then p_level else 'easy' end;
  tries int := case when p_game = 'guessing' then 5 * greatest(coalesce(p_tries_left, 0), 0) else 0 end;
  walls int := case when p_game = 'walls' then 3 * greatest(coalesce(p_walls_left, 0), 0) else 0 end;
begin
  if p_game not in ('guessing', 'xo', 'walls') or p_mode = 'phone' then return 0; end if;
  if p_mode = 'friend' then
    if p_result = 'win' then return (case when p_game = 'walls' then 35 else 25 end) + tries + walls; end if;
    return case when p_result = 'draw' then 8 else 2 end;
  end if;
  if p_result = 'win' then
    return case p_game
             when 'guessing' then case lv when 'easy' then 10 when 'medium' then 20 else 30 end
             when 'xo' then case lv when 'easy' then 10 when 'medium' then 20 else 30 end
             else case lv when 'easy' then 15 when 'medium' then 30 else 45 end
           end
           + tries + walls
           + case when p_game = 'walls' and coalesce(p_moves, 0) between 1 and 14 then 10 else 0 end;
  end if;
  if p_result = 'draw' then
    return case when p_game = 'xo' and lv = 'hard' then 15 else 5 end;
  end if;
  return case when p_game = 'xo' then 1 else 2 end;
end $$;

-- A valid time zone name, else Lagos.
create or replace function hub_tz(p_tz text) returns text
language sql stable set search_path = public, pg_catalog as $$
  select coalesce((select name from pg_timezone_names where name = p_tz limit 1), 'Africa/Lagos')
$$;

-- The new stats_play: the phone says what happened; the server decides the points.
create or replace function stats_play(p_player uuid, p_name text, p_avatar int, p_game text, p_mode text,
                                      p_result text, p_level text, p_tries int,
                                      p_tries_left int, p_walls_left int, p_moves int, p_room text,
                                      p_build text, p_at text)
returns void language plpgsql security definer set search_path = public as $$
declare
  bld text := case when p_build ~ '^[A-Za-z0-9:T-]{1,20}$' then p_build else null end;
  at_ts timestamptz;
  lv text := case when p_level ~ '^[a-z]{1,10}$' then p_level else null end;
  tl int := case when p_tries_left between 0 and 20 then p_tries_left else null end;
  wl int := case when p_walls_left between 0 and 10 then p_walls_left else null end;
  mv int := case when p_moves between 1 and 500 then p_moves else null end;
  pts int;
  r rooms%rowtype;
  ok boolean := true;
begin
  begin
    at_ts := p_at::timestamptz;
  exception when others then
    at_ts := null;
  end;
  -- a phone clock far off, or a game older than 3 days: don't trust the time
  if at_ts is not null and (at_ts > now() + interval '5 minutes' or at_ts < now() - interval '3 days') then
    at_ts := null;
  end if;
  if at_ts is not null then at_ts := least(at_ts, now()); end if;
  if p_player is null or not hub_game_known(p_game)
     or p_mode not in ('solo', 'computer', 'friend', 'phone')
     or p_result not in ('win', 'lose', 'draw') then
    return;
  end if;
  perform stats_touch(p_player, p_name, p_avatar);
  -- a real game takes a few seconds; ignore floods
  if (select count(*) from plays where player_id = p_player and created_at > now() - interval '10 seconds') >= 4 then
    return;
  end if;
  pts := points_for(p_game, p_mode, p_result, lv, tl, wl, mv);
  -- at most 700 game points an hour
  pts := least(pts, greatest(0, 700 - coalesce((select sum(points) from plays
           where player_id = p_player and created_at > now() - interval '1 hour'), 0)))::int;
  -- an online win counts for the challenge only if the room's score on the server backs it up
  if p_mode = 'friend' and p_result = 'win' then
    select * into r from rooms where code = upper(coalesce(p_room, '')) and p_player in (host_id, guest_id) and guest_id is not null;
    ok := found and coalesce((r.score ->> case when r.host_id = p_player then 'host' else 'guest' end)::int, 0)
          > (select count(*) from plays where player_id = p_player and room_code = r.code and result = 'win' and verified);
  end if;
  insert into plays(player_id, game_id, mode, result, level, tries, points, tries_left, walls_left, moves, room_code, verified,
                    build, played_at)
    values (p_player, p_game, p_mode, p_result, lv,
            case when p_tries between 0 and 100 then p_tries else null end, pts, tl, wl, mv,
            case when p_mode = 'friend' and p_room ~ '^[A-Za-z0-9]{4}$' then upper(p_room) end, ok,
            case when at_ts is not null then bld end, at_ts);
  -- online: both players become friends
  if p_mode = 'friend' and p_room ~ '^[A-Za-z0-9]{4}$' then
    select * into r from rooms where code = upper(p_room) and p_player in (host_id, guest_id) and guest_id is not null;
    if found and exists (select 1 from players where id = r.host_id) and exists (select 1 from players where id = r.guest_id) then
      insert into friends(player_id, friend_id) values (r.host_id, r.guest_id), (r.guest_id, r.host_id)
        on conflict do nothing;
    end if;
  end if;
end $$;

-- Phones on the app from 22–24 Dec (they send no version or time): a game counts as played
-- now, unless it comes right after another one, the way saved games are sent in a burst.
-- Phones on the oldest app (the 8-field call below) never count for the challenge.
create or replace function stats_play(p_player uuid, p_name text, p_avatar int, p_game text, p_mode text,
                                      p_result text, p_level text, p_tries int,
                                      p_tries_left int, p_walls_left int, p_moves int, p_room text)
returns void language sql security definer set search_path = public as $$
  select stats_play(p_player, p_name, p_avatar, p_game, p_mode, p_result, p_level, p_tries,
                    p_tries_left, p_walls_left, p_moves, p_room, 'v3',
                    case when exists (select 1 from plays where player_id = p_player and created_at > now() - interval '3 seconds')
                         then null else now()::text end)
$$;

-- Phones still on the old app: same, without the new details.
create or replace function stats_play(p_player uuid, p_name text, p_avatar int, p_game text, p_mode text,
                                      p_result text, p_level text, p_tries int)
returns void language sql security definer set search_path = public as $$
  select stats_play(p_player, p_name, p_avatar, p_game, p_mode, p_result, p_level, p_tries,
                    null::int, null::int, null::int, null::text, null::text, null::text)
$$;

-- First open of a local day. Day N gives 5 × N points (50 from Day 10), Day 7 +50, Day 30 +300.
create or replace function streak_claim(p_player uuid, p_day text, p_tz text, p_name text, p_avatar int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  tz text := hub_tz(p_tz);
  today date := (now() at time zone tz)::date;
  d date;
  prev int;
  n int;
  pts int;
  b int;
  row streak_days%rowtype;
begin
  if p_player is null then return jsonb_build_object('error', 'player'); end if;
  begin
    d := p_day::date;
  exception when others then
    return jsonb_build_object('error', 'day');
  end;
  if d is null or abs(d - today) > 1 then return jsonb_build_object('error', 'day'); end if;
  perform stats_touch(p_player, p_name, p_avatar);
  -- already claimed this day, or a later one (a phone clock running ahead)
  select * into row from streak_days where player_id = p_player and day >= d order by day desc limit 1;
  if found then
    return jsonb_build_object('day', row.streak, 'points', row.points, 'bonus', row.bonus, 'already', true);
  end if;
  select streak into prev from streak_days where player_id = p_player and day = d - 1;
  n := coalesce(prev, 0) + 1;
  pts := least(5 * n, 50);
  b := case n when 7 then 50 when 30 then 300 else 0 end;
  insert into streak_days(player_id, day, streak, points, bonus) values (p_player, d, n, pts, b)
    on conflict do nothing;
  return jsonb_build_object('day', n, 'points', pts, 'bonus', b, 'already', false);
end $$;

-- Rankings for one game ('all' | 'guessing' | 'xo' | 'walls'), time range ('week' | 'month' | 'year' | 'all'),
-- who ('friends' | 'everyone') and order ('pts' | 'wins'). Top 50 plus the asking player's own row.
create or replace function leaderboard(p_player uuid, p_game text, p_period text, p_scope text, p_rank text, p_tz text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  tz text := hub_tz(p_tz);
  game text := case when p_game in ('all', 'guessing', 'xo', 'walls') then p_game else 'all' end;
  period text := case when p_period in ('week', 'month', 'year', 'all') then p_period else 'week' end;
  scope text := case when p_scope = 'everyone' then 'everyone' else 'friends' end;
  by_wins boolean := p_rank = 'wins';
  local_now timestamp := now() at time zone tz;
  unit text := case period when 'week' then 'week' when 'month' then 'month' when 'year' then 'year' else null end;
  start_local timestamp := case when unit is null then '-infinity'::timestamp else date_trunc(unit, local_now) end;
  prev_local timestamp := case when unit is null then null else date_trunc(unit, local_now) - ('1 ' || unit)::interval end;
  t_start timestamptz := case when unit is null then '-infinity'::timestamptz else start_local at time zone tz end;
  t_prev timestamptz := case when prev_local is null then null else prev_local at time zone tz end;
  t_end timestamptz := 'infinity';
  ch challenges%rowtype;
  in_ch boolean := false;
  top jsonb;
  me jsonb;
  prev_rank int;
begin
  -- While a challenge runs, every board shows the challenge standings alone:
  -- game points since it started, the same as its rank. Once it ends, the
  -- boards go back to normal (the results pop-up tells everyone who won).
  select * into ch from challenges
    where active and starts_at <= now() and now() < ends_at
    order by starts_at desc limit 1;
  if found then
    in_ch := true;
    t_start := ch.starts_at;
    t_end := ch.ends_at;
    t_prev := null;
  end if;
  with pool as (
    select id from players where scope = 'everyone'
    union select p_player from players where scope = 'friends' and id = p_player
    union select friend_id from friends where scope = 'friends' and player_id = p_player
  ), g as (
    select p.player_id,
           sum(p.points)::int as pts,
           count(*) filter (where p.result = 'win')::int as wins,
           count(*) filter (where p.result = 'draw')::int as draws,
           min(case when p.result = 'win' and p.game_id = 'guessing' then p.tries end) as best_tries,
           min(case when p.result = 'win' and p.game_id = 'walls' then coalesce(p.moves, p.tries) end) as best_moves,
           max(coalesce(p.played_at, p.created_at)) as last_at
    from plays p join pool l on l.id = p.player_id
    where p.created_at >= t_start and p.created_at < t_end and p.mode <> 'phone' and (game = 'all' or p.game_id = game)
      and (not in_ch or challenge_play(p, ch))
    group by p.player_id
  ), s as (
    select sd.player_id, sum(sd.points + sd.bonus)::int as spts, max(sd.created_at) as last_at
    from streak_days sd join pool l on l.id = sd.player_id
    where game = 'all' and not in_ch and sd.day >= start_local::date
    group by sd.player_id
  ), f as (
    -- invite points (200 per friend who played their first game) count in "all games"
    select rf.referrer as player_id, sum(rf.points)::int as fpts, max(rf.created_at) as last_at
    from referrals rf join pool l on l.id = rf.referrer
    where game = 'all' and rf.created_at >= t_start and rf.created_at < t_end
    group by rf.referrer
  ), rows as (
    select l.id,
           coalesce(g.pts, 0) + coalesce(s.spts, 0) + coalesce(f.fpts, 0) as points,
           coalesce(g.wins, 0) as wins, coalesce(g.draws, 0) as draws,
           coalesce(s.spts, 0) as streak_points,
           case game when 'guessing' then g.best_tries when 'walls' then g.best_moves else null end as best,
           greatest(g.last_at, s.last_at, f.last_at) as last_at
    from pool l left join g on g.player_id = l.id left join s on s.player_id = l.id left join f on f.player_id = l.id
    where l.id = p_player or scope = 'friends' or g.player_id is not null or s.player_id is not null or f.player_id is not null
  ), ranked as (
    select r.*, coalesce(pl.username, pl.name) as name, pl.avatar,
           row_number() over (order by
             case when by_wins then r.wins else r.points end desc,
             case when by_wins then r.points when in_ch then 0 else r.wins end desc,
             r.last_at asc nulls last, pl.first_seen asc) as rank
    from rows r join players pl on pl.id = r.id
  )
  select
    coalesce((select jsonb_agg(jsonb_build_object('rank', rank, 'name', name, 'avatar', avatar, 'points', points,
                'wins', wins, 'draws', draws, 'streakPoints', streak_points, 'best', best, 'me', id = p_player) order by rank)
              from ranked where rank <= 50), '[]'::jsonb),
    (select jsonb_build_object('rank', rank, 'name', name, 'avatar', avatar, 'points', points, 'wins', wins,
            'draws', draws, 'streakPoints', streak_points, 'best', best) from ranked where id = p_player)
  into top, me;

  -- places moved since the last period (week/month/year): rank over the previous period alone
  if t_prev is not null and me is not null then
    with pool as (
      select id from players where scope = 'everyone'
      union select p_player from players where scope = 'friends' and id = p_player
      union select friend_id from friends where scope = 'friends' and player_id = p_player
    ), g as (
      select p.player_id, sum(p.points)::int as pts, count(*) filter (where p.result = 'win')::int as wins, max(p.created_at) as last_at
      from plays p join pool l on l.id = p.player_id
      where p.created_at >= t_prev and p.created_at < t_start and p.mode <> 'phone' and (game = 'all' or p.game_id = game)
      group by p.player_id
    ), s as (
      select sd.player_id, sum(sd.points + sd.bonus)::int as spts
      from streak_days sd join pool l on l.id = sd.player_id
      where game = 'all' and sd.day >= prev_local::date and sd.day < start_local::date
      group by sd.player_id
    ), f as (
      select rf.referrer as player_id, sum(rf.points)::int as fpts
      from referrals rf join pool l on l.id = rf.referrer
      where game = 'all' and rf.created_at >= t_prev and rf.created_at < t_start
      group by rf.referrer
    ), r as (
      select id, sum(points)::int as points, sum(wins)::int as wins, max(last_at) as last_at from (
        select player_id as id, pts as points, wins, last_at from g
        union all select player_id, spts, 0, null from s
        union all select player_id, fpts, 0, null from f) u
      group by id
    ), k as (
      select id, row_number() over (order by
               case when by_wins then wins else points end desc,
               case when by_wins then points else wins end desc, last_at asc nulls last) as rank
      from r
    )
    select rank into prev_rank from k where id = p_player;
    if prev_rank is not null then
      me := me || jsonb_build_object('change', prev_rank - (me ->> 'rank')::int);
    end if;
  end if;

  return jsonb_build_object('rows', top, 'me', me, 'game', game, 'period', period, 'scope', scope,
                            'rank', case when by_wins then 'wins' else 'pts' end,
                            'challenge', case when in_ch then ch.starts_at end);
end $$;

-- =====================================================================
-- Live games (spec §6.7): a 2-minute server clock per turn. XO and Walls
-- have one clock (turn_deadline) for whoever is to move; in Guessing both
-- play at once, so each has a clock per guess (deadline_a = host,
-- deadline_b = guest). When a clock runs out, either phone calls
-- claim_timeout and the other player wins the round. Leaving a game in the
-- middle gives the friend the win (hub_leave_room); the leaver's play is
-- recorded with left_early and 0 points.
-- =====================================================================
alter table rooms add column if not exists turn_deadline timestamptz;
alter table rooms add column if not exists deadline_a timestamptz;
alter table rooms add column if not exists deadline_b timestamptz;
alter table rooms add column if not exists timeout jsonb;      -- { who: host|guest, round }
alter table rooms add column if not exists left_by jsonb;      -- { who: host|guest, name, round }
alter table plays add column if not exists left_early boolean not null default false;
alter table plays add column if not exists session_id uuid;
alter table plays add column if not exists round_no int;
alter table rooms add column if not exists finished_at timestamptz;  -- when the last round ended

-- The break between rounds: the next round starts by itself after it (both
-- phones count down to finished_at + this). About 5 seconds once the result
-- shows, which takes a moment to appear.
create or replace function hub_break_seconds() returns numeric
language sql immutable set search_path = public, pg_catalog as $$ select 6.5 $$;

-- No move made in this round yet (by either player): leaving now costs nothing.
create or replace function hub_round_fresh(p_game text, p_state jsonb) returns boolean
language plpgsql immutable set search_path = public, pg_catalog as $$
begin
  if p_game = 'xo' then
    return not exists (select 1 from jsonb_array_elements(coalesce(p_state -> 'board', xo_empty_board())) c where c <> 'null'::jsonb);
  elsif p_game = 'walls' then
    return p_state -> 'last' is null or p_state -> 'last' = 'null'::jsonb;
  elsif p_game = 'guessing' then
    return jsonb_array_length(coalesce(p_state -> 'guesses' -> 'host', '[]')) = 0
       and jsonb_array_length(coalesce(p_state -> 'guesses' -> 'guest', '[]')) = 0;
  end if;
  return false;
end $$;

create or replace function hub_turn_seconds() returns int
language sql immutable set search_path = public, pg_catalog as $$ select 120 $$;

-- Whose move it is: host | guest (null in Guessing, or when the round is over).
create or replace function hub_turn_role(p_game text, p_state jsonb) returns text
language plpgsql immutable set search_path = public, pg_catalog as $$
declare m text;
begin
  if p_game = 'xo' then
    if xo_outcome(p_state) is not null then return null; end if;
    m := xo_turn(coalesce(p_state -> 'board', xo_empty_board()));
    if m = 'X' then return p_state ->> 'x_role'; end if;
    return case when p_state ->> 'x_role' = 'host' then 'guest' else 'host' end;
  elsif p_game = 'walls' then
    if p_state ->> 'won' is not null then return null; end if;
    return case p_state ->> 'turn' when 'a' then 'host' when 'b' then 'guest' end;
  end if;
  return null;
end $$;

-- Keeps the clocks right on every change to a room.
create or replace function hub_clock_trigger() returns trigger
language plpgsql set search_path = public, pg_catalog as $$
declare
  t interval := make_interval(secs => hub_turn_seconds());
  fresh boolean := new.status = 'playing' and (old.status is distinct from 'playing' or new.round <> old.round);
begin
  if new.status = 'finished' and old.status is distinct from 'finished' then
    new.finished_at := now();
  end if;
  if new.status <> 'playing' then
    new.turn_deadline := null;
    new.deadline_a := null;
    new.deadline_b := null;
    return new;
  end if;
  if new.game_id = 'guessing' then
    if fresh then
      new.deadline_a := now() + t;
      new.deadline_b := now() + t;
    else
      if jsonb_array_length(coalesce(new.state -> 'guesses' -> 'host', '[]')) <> jsonb_array_length(coalesce(old.state -> 'guesses' -> 'host', '[]')) then
        new.deadline_a := case when (guessing_player(new.state, 'host') ->> 'done')::boolean then null else now() + t end;
      end if;
      if jsonb_array_length(coalesce(new.state -> 'guesses' -> 'guest', '[]')) <> jsonb_array_length(coalesce(old.state -> 'guesses' -> 'guest', '[]')) then
        new.deadline_b := case when (guessing_player(new.state, 'guest') ->> 'done')::boolean then null else now() + t end;
      end if;
    end if;
  else
    if fresh or hub_turn_role(new.game_id, new.state) is distinct from hub_turn_role(old.game_id, old.state)
       or new.state -> 'last' is distinct from old.state -> 'last' then
      new.turn_deadline := case when hub_turn_role(new.game_id, new.state) is null then null else now() + t end;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists rooms_clock on rooms;
create trigger rooms_clock before update on rooms for each row execute function hub_clock_trigger();

-- Ends the round for a timeout: w wins. Called with the row locked.
create or replace function hub_end_round(p_code text, w text, extra jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare r rooms%rowtype; k text := case w when 'draw' then 'draws' else w end;
begin
  select * into r from rooms where code = p_code;
  update rooms set
    status = 'finished',
    state = r.state || jsonb_build_object('winner', w),
    score = jsonb_set(r.score, array[k], to_jsonb(coalesce((r.score ->> k)::int, 0) + 1)),
    updated_at = now()
  where code = p_code;
  if extra is not null then
    update rooms set timeout = coalesce(extra -> 'timeout', timeout), left_by = coalesce(extra -> 'left_by', left_by) where code = p_code;
  end if;
end $$;

-- 'won' | 'lost' | 'not_yet' | 'no'  (for the player asking)
create or replace function claim_timeout(p_code text, p_player uuid) returns text
language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  me text;
  loser text;
  grace interval := interval '1 second';
  ha boolean;
  gb boolean;
begin
  perform hub_finalize(upper(p_code));
  select * into r from rooms where code = upper(p_code) for update;
  if not found or p_player not in (r.host_id, coalesce(r.guest_id, r.host_id)) then return 'no'; end if;
  me := case when r.host_id = p_player then 'host' else 'guest' end;
  if r.left_by is not null and r.status = 'playing' then return 'no'; end if;
  if r.status <> 'playing' then
    if r.timeout is not null and (r.timeout ->> 'round')::int = r.round then
      return case when r.timeout ->> 'who' = me then 'lost' else 'won' end;
    end if;
    return 'no';
  end if;
  if r.game_id = 'guessing' then
    ha := r.deadline_a is not null and now() > r.deadline_a + grace;
    gb := r.deadline_b is not null and now() > r.deadline_b + grace;
    if not ha and not gb then return 'not_yet'; end if;
    loser := case when ha and gb then case when r.deadline_a <= r.deadline_b then 'host' else 'guest' end
                  when ha then 'host' else 'guest' end;
  else
    if r.turn_deadline is null or now() <= r.turn_deadline + grace then return 'not_yet'; end if;
    loser := hub_turn_role(r.game_id, r.state);
    if loser is null then return 'not_yet'; end if;
  end if;
  perform hub_end_round(r.code, case loser when 'host' then 'guest' else 'host' end,
                        jsonb_build_object('timeout', jsonb_build_object('who', loser, 'round', r.round)));
  return case when loser = me then 'lost' else 'won' end;
end $$;

-- Leaving. Once a move has been made in the round, the friend wins that
-- round (+1 to the score; the rest of the record stays) and the leaver loses
-- the game: their play is recorded with left_early and 0 points ('forfeit').
-- Between rounds, or before anyone has moved, leaving costs nothing ('left').
-- Either way the room closes: no more rounds.
drop function if exists hub_leave_room(text, uuid);
create or replace function hub_leave_room(p_code text, p_player uuid)
returns text language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  me text;
  nm text;
begin
  select * into r from rooms where code = p_code for update;
  if not found then return 'no'; end if;
  if p_player not in (r.host_id, coalesce(r.guest_id, r.host_id)) then return 'no'; end if;
  me := case when r.host_id = p_player then 'host' else 'guest' end;
  nm := case me when 'host' then r.host_name else r.guest_name end;
  if r.guest_id is null then
    update rooms set status = 'cancelled', updated_at = now() where code = r.code;
    return 'left';
  end if;
  if r.left_by is not null then return 'left'; end if;
  if r.status = 'playing' and not hub_round_fresh(r.game_id, r.state) then
    perform hub_end_round(r.code, case me when 'host' then 'guest' else 'host' end,
                          jsonb_build_object('left_by', jsonb_build_object('who', me, 'name', nm, 'round', r.round, 'mid', true)));
    insert into plays(player_id, game_id, mode, result, points, left_early, round_no)
      select p_player, r.game_id, 'friend', 'lose', 0, true, r.round
      where exists (select 1 from players where id = p_player);
    update rooms set expires_at = least(expires_at, now() + interval '1 hour') where code = r.code;
    return 'forfeit';
  end if;
  if r.status <> 'cancelled' then
    update rooms set left_by = jsonb_build_object('who', me, 'name', nm, 'round', r.round, 'mid', false),
                     turn_deadline = null, deadline_a = null, deadline_b = null, updated_at = now()
      where code = r.code;
  end if;
  update rooms set expires_at = least(expires_at, now() + interval '1 hour') where code = r.code;
  return 'left';
end $$;

-- No rematch once someone left.
create or replace function hub_next_round(p_code text, p_player uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare r rooms%rowtype;
begin
  select * into r from rooms where code = p_code for update;
  if not found or r.status <> 'finished' or r.guest_id is null or p_player not in (r.host_id, r.guest_id)
     or r.left_by is not null
     or (r.finished_at is not null and now() < r.finished_at + make_interval(secs => hub_break_seconds() - 0.6)) then
    return false;
  end if;
  update rooms set round = round + 1,
    status = case when hub_auto_start(r.game_id) then 'playing' else 'ready' end,
    state = case when hub_auto_start(r.game_id)
                 then hub_start_state(r.game_id, hub_reset_state(r.game_id, r.state))
                 else hub_reset_state(r.game_id, r.state) end,
    updated_at = now()
    where code = r.code;
  return true;
end $$;

-- Everything one player is allowed to see about the room, with the clocks,
-- avatars, a timeout or a friend who left.
create or replace function hub_room_state(p_code text, p_player uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  r rooms%rowtype;
  role text;
  other text;
begin
  perform hub_finalize(p_code);
  select * into r from rooms where code = p_code;
  if not found then return jsonb_build_object('exists', false); end if;
  if r.host_id = p_player then role := 'host';
  elsif r.guest_id = p_player then role := 'guest';
  else return jsonb_build_object('exists', true, 'member', false, 'status', r.status, 'game_id', r.game_id);
  end if;
  other := case role when 'host' then 'guest' else 'host' end;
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
    'host_avatar', (select avatar from players where id = r.host_id),
    'guest_avatar', (select avatar from players where id = r.guest_id),
    'score', r.score,
    'expires_at', r.expires_at,
    'server_now', now(),
    'turn', hub_turn_role(r.game_id, r.state),
    'deadline', case when r.game_id = 'guessing'
                     then case role when 'host' then r.deadline_a else r.deadline_b end
                     else r.turn_deadline end,
    'their_deadline', case when r.game_id = 'guessing'
                           then case role when 'host' then r.deadline_b else r.deadline_a end end,
    'timeout', case when r.timeout is not null and (r.timeout ->> 'round')::int = r.round then r.timeout end,
    'left_by', r.left_by,
    'next_at', case when r.status = 'finished' and r.left_by is null and r.finished_at is not null
                    then r.finished_at + make_interval(secs => hub_break_seconds()) end,
    'game', hub_view(r.game_id, r.status, r.state, role, r.guest_id is not null));
end $$;

-- =====================================================================
-- Usernames (spec §6.2). 3 to 15 of a-z 0-9 _, stored lowercase, unique,
-- shown with @. The username is also the player's invite code. It can't be
-- changed in v1. claim_username is atomic thanks to the unique index.
-- =====================================================================
alter table players add column if not exists username text;
create unique index if not exists players_username_key on players (lower(username));
do $$ begin
  alter table players add constraint username_format check (username is null or username ~ '^[a-z0-9_]{3,15}$');
exception when duplicate_object then null; end $$;

create or replace function username_state(u text) returns text
language sql stable security definer set search_path = public as $$
  select case
    when u is null or u = '' then 'empty'
    when u ~ '[^a-z0-9_]' then 'bad'
    when length(u) < 3 then 'short'
    when length(u) > 15 then 'bad'
    when u in ('prime', 'admin', 'support', 'help', 'official', 'primegames') or u like '%admin%' then 'taken'
    when exists (select 1 from players where lower(username) = u) then 'taken'
    else 'ok' end
$$;

-- { state: ok | empty | short | bad | taken, tries: [two free suggestions when taken] }
create or replace function username_available(p_u text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  u text := lower(regexp_replace(coalesce(p_u, ''), '^@', ''));
  st text := username_state(u);
  base text := left(regexp_replace(u, '[^a-z0-9_]', '', 'g'), 11);
  tries text[] := '{}';
  c text;
begin
  if st = 'taken' then
    if length(base) < 3 then base := 'player'; end if;
    foreach c in array array[base || '_ng', base || '7', base || '_1', base || '99', base || '_x', base || '2026'] loop
      exit when cardinality(tries) >= 2;
      if username_state(c) = 'ok' then tries := tries || c; end if;
    end loop;
  end if;
  return jsonb_build_object('state', st, 'tries', to_jsonb(tries));
end $$;

-- { ok: true, username } or { ok: false, state }
create or replace function claim_username(p_player uuid, p_u text, p_avatar int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  u text := lower(regexp_replace(coalesce(p_u, ''), '^@', ''));
  have text;
  st text;
begin
  if p_player is null then return jsonb_build_object('ok', false, 'state', 'bad'); end if;
  select username into have from players where id = p_player;
  if have is not null then return jsonb_build_object('ok', true, 'username', have); end if;
  st := username_state(u);
  if st <> 'ok' then return jsonb_build_object('ok', false, 'state', st); end if;
  begin
    insert into players(id, name, avatar, username) values (p_player, u, greatest(0, least(coalesce(p_avatar, 0), 5)), u)
    on conflict (id) do update set username = u, name = u where players.username is null;
  exception when unique_violation then
    return jsonb_build_object('ok', false, 'state', 'taken');
  end;
  return jsonb_build_object('ok', true, 'username', u);
end $$;

-- =====================================================================
-- Getting a username back on a new phone, by email (owner's choice).
-- The phone signs in with a one-time code from Supabase Auth, then links its
-- player (link_recovery) or, on a new phone, gets it back (recover_player).
-- =====================================================================
alter table players add column if not exists recovery_user uuid;
alter table players add column if not exists recovery_email text;
create unique index if not exists players_recovery_user on players (recovery_user) where recovery_user is not null;

-- { ok } | { error: 'signin' | 'no_username' | 'email_used' }
create or replace function link_recovery(p_player uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  mail text := lower(auth.jwt() ->> 'email');
begin
  if uid is null then return jsonb_build_object('error', 'signin'); end if;
  if not exists (select 1 from players where id = p_player and username is not null) then
    return jsonb_build_object('error', 'no_username');
  end if;
  if exists (select 1 from players where recovery_user = uid and id <> p_player) then
    return jsonb_build_object('error', 'email_used');
  end if;
  update players set recovery_user = uid, recovery_email = mail where id = p_player;
  return jsonb_build_object('ok', true);
end $$;

-- { id, username, avatar } | { error: 'signin' | 'none' }
create or replace function recover_player() returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); p players%rowtype;
begin
  if uid is null then return jsonb_build_object('error', 'signin'); end if;
  select * into p from players where recovery_user = uid;
  if not found then return jsonb_build_object('error', 'none'); end if;
  return jsonb_build_object('id', p.id, 'username', p.username, 'avatar', p.avatar);
end $$;

-- The phone's own recovery email (masked), for Settings.
create or replace function my_recovery(p_player uuid) returns text
language sql stable security definer set search_path = public as $$
  select case when recovery_email is null then null
    else left(recovery_email, 1) || '•••' || substr(recovery_email, position('@' in recovery_email)) end
  from players where id = p_player
$$;

-- =====================================================================
-- Invites and referrals (spec §6.3, §0.4.4). 200 points to the inviter only,
-- once per new player, after that player's first finished game.
-- =====================================================================
create table if not exists ref_opens (
  id bigint generated always as identity primary key,
  ref text not null,
  src text,
  device_hash text not null,
  opened_at timestamptz not null default now(),
  unique (ref, device_hash)
);
create table if not exists referrals (
  referred_player uuid primary key references players(id) on delete cascade,
  referrer uuid not null references players(id) on delete cascade,
  src text,
  points int not null default 200,
  created_at timestamptz not null default now(),
  check (referred_player <> referrer)
);
create index if not exists referrals_referrer on referrals(referrer, created_at desc);
alter table ref_opens enable row level security;
alter table referrals enable row level security;
revoke all on ref_opens, referrals from anon, authenticated;

create or replace function hub_src(p text) returns text
language sql immutable set search_path = public, pg_catalog as $$
  select case when p in ('wa', 'x', 'ig', 'share', 'copy', 'receipt', 'rank', 'room', 'challenge') then p else 'link' end
$$;

create or replace function log_ref_open(p_ref text, p_src text, p_device text) returns void
language sql security definer set search_path = public as $$
  insert into ref_opens(ref, src, device_hash)
  select lower(left(regexp_replace(coalesce(p_ref, ''), '^@', ''), 15)), hub_src(p_src), left(coalesce(p_device, ''), 64)
  where coalesce(p_ref, '') ~ '^@?[A-Za-z0-9_]{3,15}$' and length(coalesce(p_device, '')) >= 8
  on conflict (ref, device_hash) do nothing
$$;

-- true when the inviter got the points.
create or replace function record_referral(p_player uuid, p_ref text, p_src text) returns boolean
language plpgsql security definer set search_path = public as $$
declare
  inviter uuid;
  n int;
begin
  select id into inviter from players where lower(username) = lower(regexp_replace(coalesce(p_ref, ''), '^@', ''));
  if inviter is null or inviter = p_player then return false; end if;
  if not exists (select 1 from players where id = p_player and username is not null) then return false; end if;
  if exists (select 1 from referrals where referred_player = p_player) then return false; end if;
  -- only a new player: their first finished games (a few, so a slow network can't miss it)
  select count(*) into n from plays where player_id = p_player;
  if n < 1 or n > 5 then return false; end if;
  insert into referrals(referred_player, referrer, src, points) values (p_player, inviter, hub_src(p_src), 200)
  on conflict do nothing;
  return found;
end $$;

-- { opened, joined, points, latest: [{ username, avatar }] }
create or replace function my_invites(p_player uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'opened', (select count(*) from ref_opens o where o.ref = lower(p.username)),
    'joined', (select count(*) from referrals r where r.referrer = p.id),
    'points', (select coalesce(sum(r.points), 0) from referrals r where r.referrer = p.id),
    'latest', coalesce((select jsonb_agg(x order by x ->> 'at' desc) from (
        select jsonb_build_object('username', q.username, 'avatar', q.avatar, 'at', r.created_at) x
        from referrals r join players q on q.id = r.referred_player
        where r.referrer = p.id order by r.created_at desc limit 3) t), '[]'::jsonb))
  from players p where p.id = p_player
$$;

-- =====================================================================
-- The ₦20,000 Challenge (23 Dec update). One row per challenge: the dates
-- and prizes live here, so they change in one place and the phone can't
-- fake them. Standings are worked out here too:
--  * top performer: game points earned between starts_at and ends_at (no
--    streak or invite points; those live in other tables). Online wins
--    count only when the room's server score backs them up (plays.verified).
--  * top referrer: friends who joined with your link during the challenge
--    and really play: 3 separate sessions, 10 finished games, 1 online
--    game, by the end. At most 30 per person.
-- Only the #1 of each wins; the top referrer needs at least min_referrals (5).
-- The owner checks the top 5 by hand before paying.
-- =====================================================================
create table if not exists challenges (
  id text primary key,
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  prize_performer int not null default 15000,
  prize_referrer int not null default 5000,
  active boolean not null default false,
  check (ends_at > starts_at)
);
-- the top referrer needs at least this many counted friends to win
alter table challenges add column if not exists min_referrals int not null default 5;
alter table challenges enable row level security;
revoke all on challenges from anon, authenticated;

-- A game that counts for a challenge: sent by the current app (build set), played
-- inside the challenge (by the phone's time, so saved old games don't count).
create or replace function challenge_play(p plays, c challenges) returns boolean
language sql immutable as $$
  select p.build is not null and p.played_at >= c.starts_at and p.played_at < c.ends_at
     and p.created_at >= c.starts_at
     and p.mode <> 'phone' and not p.left_early and p.verified and p.points > 0
$$;

-- Points per player in a challenge: game points and invite points.
create or replace function challenge_points(c challenges)
returns table(player_id uuid, points int, last_at timestamptz)
language sql stable security definer set search_path = public as $$
  -- game points, plus 200 for each friend who joined with your link and played during it
  select u.player_id, sum(u.points)::int, max(u.at)
  from (
    select p.player_id, p.points, p.played_at as at from plays p where challenge_play(p, c)
    union all
    select r.referrer, r.points, r.created_at from referrals r
    where r.created_at >= c.starts_at and r.created_at < c.ends_at and r.points > 0
  ) u
  group by u.player_id
$$;

-- Friends each player brought in who count.
create or replace function challenge_friends(c challenges)
returns table(referrer uuid, friends int, last_at timestamptz)
language sql stable security definer set search_path = public as $$
  -- a session: playing again after 30 minutes or more without a game
  select x.referrer, least(count(*), 30)::int, max(x.created_at)
  from referrals x
  join players q on q.id = x.referred_player
  cross join lateral (
    select count(*) filter (where g.prev is null or g.created_at - g.prev >= interval '30 minutes') as sessions,
           count(*) as games,
           count(*) filter (where g.mode = 'friend') as online
    from (select pl.played_at as created_at, pl.mode, lag(pl.played_at) over (order by pl.played_at) as prev
          from plays pl
          where pl.player_id = x.referred_player and pl.build is not null and pl.played_at < c.ends_at
            and not pl.left_early) g
  ) st
  where q.first_seen >= c.starts_at and q.first_seen < c.ends_at
    and st.sessions >= 3 and st.games >= 10 and st.online >= 1
  group by x.referrer
$$;

-- Founder: who brought friends in. Everyone with at least one referral, with
-- how many they brought in total, during the latest challenge, and how many of
-- those count for the top referrer prize (same rule as challenge_friends).
create or replace function founder_referrers(p_pass text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  c text := founder_check(p_pass);
  ch challenges%rowtype;
begin
  if c <> 'ok' then return jsonb_build_object('error', c); end if;
  select * into ch from challenges where starts_at <= now() order by starts_at desc limit 1;
  return jsonb_build_object(
    'challenge', case when ch.id is null then null else jsonb_build_object(
      'title', ch.title, 'starts_at', ch.starts_at, 'ends_at', ch.ends_at, 'min_referrals', ch.min_referrals) end,
    'total', (select count(*) from referrals),
    'rows', coalesce((select jsonb_agg(t order by (t->>'counted')::int desc, (t->>'in_challenge')::int desc, (t->>'total')::int desc, t->>'last_at' desc) from (
      select jsonb_build_object(
        'player', p.id, 'name', coalesce(p.username, p.name), 'avatar', p.avatar,
        'total', count(*),
        'in_challenge', count(*) filter (where ch.id is not null and r.created_at >= ch.starts_at and r.created_at < ch.ends_at),
        'counted', coalesce((select f.friends from challenge_friends(ch) f where ch.id is not null and f.referrer = p.id), 0),
        'last_at', max(r.created_at),
        'friends', (select jsonb_agg(jsonb_build_object('name', coalesce(q.username, q.name), 'at', r2.created_at,
                                                         'games', (select count(*) from plays pl where pl.player_id = q.id)) order by r2.created_at desc)
                    from referrals r2 join players q on q.id = r2.referred_player where r2.referrer = p.id)) t
      from referrals r join players p on p.id = r.referrer
      group by p.id
      order by count(*) desc limit 100) x), '[]'::jsonb));
end $$;

-- The challenge for Home and the Leaderboard: { active: false } when there is
-- none to show (not started, switched off, or ended more than 7 days ago).
-- { id, title, starts_at, ends_at, server_now, ended, prizes, rank, points,
--   to_first, friends, won: { performer, referrer } }
create or replace function challenge_state(p_player uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  c challenges%rowtype;
  my_pts int := 0;
  my_last timestamptz;
  top int := 0;
  rk int;
  fr int := 0;
  ended boolean;
  w_perf uuid;
  w_ref uuid;
begin
  select * into c from challenges
    where active and starts_at <= now() and now() < ends_at + interval '7 days'
    order by starts_at desc limit 1;
  if not found then return jsonb_build_object('active', false); end if;
  ended := now() >= c.ends_at;
  select coalesce(max(t.points), 0) into top from challenge_points(c) t;
  select t.points, t.last_at into my_pts, my_last from challenge_points(c) t where t.player_id = p_player;
  my_pts := coalesce(my_pts, 0);
  -- ties: whoever got there first ranks higher
  select 1 + count(*) into rk from challenge_points(c) t
    where t.points > my_pts or (t.points = my_pts and my_last is not null and t.last_at < my_last)
       or (my_last is null and t.points > 0);
  select coalesce((select t.friends from challenge_friends(c) t where t.referrer = p_player), 0) into fr;
  if ended then
    select t.player_id into w_perf from challenge_points(c) t order by t.points desc, t.last_at asc limit 1;
    select t.referrer into w_ref from challenge_friends(c) t
      where t.friends >= c.min_referrals order by t.friends desc, t.last_at asc limit 1;
  end if;
  return jsonb_build_object(
    'active', true,
    'id', c.id,
    'title', c.title,
    'starts_at', c.starts_at,
    'ends_at', c.ends_at,
    'server_now', now(),
    'ended', ended,
    'prizes', jsonb_build_object('performer', c.prize_performer, 'referrer', c.prize_referrer),
    'rank', rk,
    'points', my_pts,
    'to_first', greatest(0, top - my_pts),
    'friends', fr,
    'min_referrals', c.min_referrals,
    -- the top referrer race: the three with the most friends who count (ties: first there)
    'referrers', coalesce((select jsonb_agg(jsonb_build_object('name', coalesce(q.username, q.name), 'avatar', q.avatar,
                                                                'friends', t.friends, 'me', t.referrer = p_player) order by t.friends desc, t.last_at asc)
                           from (select * from challenge_friends(c) order by friends desc, last_at asc limit 3) t
                           join players q on q.id = t.referrer), '[]'::jsonb),
    -- the announced results (set by the owner once it ends), for the pop-up
    'results', case when ended then c.results end,
    'won', jsonb_build_object('performer', coalesce(ended and w_perf = p_player, false),
                              'referrer', coalesce(ended and w_ref = p_player, false)));
end $$;

-- What the results pop-up says once a challenge ends:
-- { performer: {name, avatar, points, founder}, runner_up: {name, avatar, points}, referrer_carry: naira }
alter table challenges add column if not exists results jsonb;

-- The first challenge: 24 Dec 2026 08:00 to 27 Dec 08:00, Lagos time (set by the owner).
insert into challenges(id, title, starts_at, ends_at, active)
  values ('ch1', '₦20,000 Challenge', '2026-12-24 08:00+01', '2026-12-27 08:00+01', true)
  on conflict (id) do nothing;

-- =====================================================================
-- Play reminders. A phone with reminders on (the default; Settings can turn
-- them off) gets a notification when Prime has not been opened for 12 hours,
-- then again every 12 hours while it stays unopened: about two a day, only
-- between 8:00 and 21:59 on the phone's clock, and not after 30 days away.
-- The remind edge function runs every hour (pg_cron) and calls remind_due(),
-- which picks the phones and marks them sent in one step, so a second run in
-- the same hour sends nothing. push_subs keeps one row per phone: news = the
-- "new game" heads-up, remind = play reminders.
-- =====================================================================
alter table push_subs add column if not exists news boolean not null default true;
alter table push_subs add column if not exists remind boolean not null default false;
alter table push_subs add column if not exists tz text;
alter table push_subs add column if not exists last_remind timestamptz;
create index if not exists push_subs_remind on push_subs(player_id) where remind;

create or replace function push_subscribe(p_player uuid, p_sub jsonb) returns boolean
language plpgsql security definer set search_path = public as $$
declare e text := p_sub ->> 'endpoint';
begin
  if e is null or e !~ '^https://' or length(e) > 1000 or length(p_sub::text) > 4000
     or (p_sub -> 'keys' ->> 'p256dh') is null or (p_sub -> 'keys' ->> 'auth') is null then
    return false;
  end if;
  insert into push_subs(endpoint, player_id, sub, news)
    values (e, p_player, jsonb_build_object('endpoint', e, 'keys', jsonb_build_object(
      'p256dh', left(p_sub -> 'keys' ->> 'p256dh', 200), 'auth', left(p_sub -> 'keys' ->> 'auth', 100))), true)
  on conflict (endpoint) do update set player_id = excluded.player_id, sub = excluded.sub, news = true;
  return true;
end $$;

create or replace function push_unsubscribe(p_endpoint text) returns void
language sql security definer set search_path = public as $$
  update push_subs set news = false where endpoint = p_endpoint;
  delete from push_subs where endpoint = p_endpoint and not news and not remind;
$$;

create or replace function push_remind(p_player uuid, p_sub jsonb, p_on boolean, p_tz text) returns boolean
language plpgsql security definer set search_path = public as $$
declare e text := p_sub ->> 'endpoint';
begin
  if e is null or e !~ '^https://' or length(e) > 1000 or length(p_sub::text) > 4000
     or (p_sub -> 'keys' ->> 'p256dh') is null or (p_sub -> 'keys' ->> 'auth') is null then
    return false;
  end if;
  if not coalesce(p_on, false) then
    update push_subs set remind = false where endpoint = e;
    delete from push_subs where endpoint = e and not news and not remind;
    return true;
  end if;
  insert into push_subs(endpoint, player_id, sub, news, remind, tz)
    values (e, p_player, jsonb_build_object('endpoint', e, 'keys', jsonb_build_object(
      'p256dh', left(p_sub -> 'keys' ->> 'p256dh', 200), 'auth', left(p_sub -> 'keys' ->> 'auth', 100))),
      false, true, hub_tz(p_tz))
  on conflict (endpoint) do update set player_id = excluded.player_id, sub = excluded.sub,
    remind = true, tz = excluded.tz;
  return true;
end $$;

-- Messages for every phone with Prime notifications on (play reminders or
-- new-game news), queued here and sent once by the broadcast edge function.
create table if not exists push_broadcasts (
  id bigint generated always as identity primary key,
  title text not null check (length(title) between 1 and 100),
  body text not null check (length(body) between 1 and 300),
  url text not null default './home',
  created_at timestamptz not null default now(),
  taken_at timestamptz,
  phones int,
  sent int
);
alter table push_broadcasts enable row level security;
revoke all on push_broadcasts from anon, authenticated;

-- For the broadcast edge function only (service role): the oldest queued
-- message and every phone to send it to, marked as taken so it goes out once.
-- Those phones skip their next play reminder, so nobody gets two in a row.
create or replace function broadcast_take() returns jsonb
language plpgsql security definer set search_path = public as $$
declare b push_broadcasts%rowtype;
begin
  select * into b from push_broadcasts where taken_at is null order by id limit 1 for update skip locked;
  if b.id is null then return jsonb_build_object('none', true); end if;
  update push_broadcasts set taken_at = now(), phones = (select count(*) from push_subs where news or remind) where id = b.id;
  update push_subs set last_remind = now() where remind;
  return jsonb_build_object('id', b.id, 'title', b.title, 'body', b.body, 'url', b.url,
    'subs', coalesce((select jsonb_agg(sub) from push_subs where news or remind), '[]'::jsonb),
    'vapid', (select jsonb_build_object('public', public_key, 'private', private_key) from push_keys where id = 1));
end $$;

create or replace function broadcast_done(p_id bigint, p_sent int, p_gone text[]) returns void
language plpgsql security definer set search_path = public as $$
begin
  update push_broadcasts set sent = greatest(coalesce(p_sent, 0), 0) where id = p_id;
  delete from push_subs where endpoint = any(coalesce(p_gone, '{}'));
  insert into push_sends(title, body, phones)
    select title, body, greatest(coalesce(p_sent, 0), 0) from push_broadcasts where id = p_id;
end $$;
revoke execute on function broadcast_take(), broadcast_done(bigint, int, text[]) from public, anon, authenticated;

-- "Tell everyone" on the founder dashboard: every phone with notifications on,
-- not only the ones that asked for new-game news.
create or replace function founder_push_list(p_pass text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c text := founder_check(p_pass);
begin
  if c <> 'ok' then return jsonb_build_object('error', c); end if;
  update push_subs set last_remind = now() where remind;
  return jsonb_build_object(
    'subs', coalesce((select jsonb_agg(sub) from push_subs where news or remind), '[]'::jsonb),
    'vapid', (select jsonb_build_object('public', public_key, 'private', private_key) from push_keys where id = 1));
end $$;

-- For the remind edge function only (service role): the phones due a reminder now,
-- marked as sent. streak = the day reached yesterday or today (0 if broken),
-- claimed = whether today was already claimed.
create or replace function remind_due() returns jsonb
language plpgsql security definer set search_path = public as $$
declare picked jsonb;
begin
  with due as (
    select s.endpoint
    from push_subs s join players p on p.id = s.player_id
    where s.remind
      and p.last_seen < now() - interval '12 hours'
      and p.last_seen > now() - interval '30 days'
      and (s.last_remind is null or s.last_remind < now() - interval '12 hours' + interval '5 minutes')
      and extract(hour from now() at time zone hub_tz(s.tz)) between 8 and 21
    for update of s skip locked
  ), marked as (
    update push_subs s set last_remind = now() from due where s.endpoint = due.endpoint
    returning s.endpoint, s.sub, s.player_id, s.tz
  )
  select coalesce(jsonb_agg(jsonb_build_object(
           'sub', m.sub,
           'name', p.name,
           'streak', coalesce((select sd.streak from streak_days sd
                               where sd.player_id = m.player_id
                                 and sd.day >= (now() at time zone hub_tz(m.tz))::date - 1
                               order by sd.day desc limit 1), 0),
           'claimed', exists(select 1 from streak_days sd where sd.player_id = m.player_id
                               and sd.day = (now() at time zone hub_tz(m.tz))::date))), '[]'::jsonb)
    into picked
  from marked m join players p on p.id = m.player_id;
  return jsonb_build_object('subs', picked,
    'vapid', (select jsonb_build_object('public', public_key, 'private', private_key) from push_keys where id = 1));
end $$;

-- For the remind edge function only: forget phones the push service says are gone.
create or replace function remind_gone(p_gone text[]) returns void
language sql security definer set search_path = public as $$
  delete from push_subs where endpoint = any(coalesce(p_gone, '{}'));
$$;

-- =====================================================================
-- Help: a player writes to the founder from the app; the founder answers
-- from the dashboard. One conversation per player.
create table if not exists support_messages (
  id bigserial primary key,
  player_id uuid not null references players(id) on delete cascade,
  from_founder boolean not null default false,
  body text not null check (length(body) between 1 and 1000),
  created_at timestamptz not null default now(),
  -- read by the other side (the founder for a player's message, the player for a reply)
  seen boolean not null default false
);
create index if not exists support_messages_player on support_messages(player_id, created_at);
alter table support_messages enable row level security;
revoke all on support_messages from anon, authenticated;

-- 'ok' | 'empty' | 'long' | 'slow' | 'player'
create or replace function support_send(p_player uuid, p_body text) returns text
language plpgsql security definer set search_path = public as $$
declare b text := btrim(coalesce(p_body, ''));
begin
  if p_player is null or not exists (select 1 from players where id = p_player) then return 'player'; end if;
  if b = '' then return 'empty'; end if;
  if length(b) > 1000 then return 'long'; end if;
  if (select count(*) from support_messages where player_id = p_player and not from_founder and created_at > now() - interval '10 minutes') >= 8
     or (select count(*) from support_messages where player_id = p_player and not from_founder and created_at > now() - interval '1 day') >= 40 then
    return 'slow';
  end if;
  insert into support_messages(player_id, body) values (p_player, b);
  return 'ok';
end $$;

-- The player's conversation, oldest first; p_mark: the replies have now been read.
create or replace function support_thread(p_player uuid, p_mark boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
declare res jsonb;
begin
  select jsonb_build_object(
    'messages', coalesce((select jsonb_agg(jsonb_build_object('id', m.id, 'mine', not m.from_founder, 'body', m.body, 'at', m.created_at) order by m.created_at)
                          from (select * from support_messages where player_id = p_player order by created_at desc limit 100) m), '[]'::jsonb),
    'unread', (select count(*) from support_messages where player_id = p_player and from_founder and not seen))
  into res;
  if p_mark then
    update support_messages set seen = true where player_id = p_player and from_founder and not seen;
  end if;
  return res;
end $$;

-- Founder: every conversation, newest first, with how many messages wait for an answer.
create or replace function founder_support(p_pass text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c text := founder_check(p_pass);
begin
  if c <> 'ok' then return jsonb_build_object('error', c); end if;
  return jsonb_build_object('threads', coalesce((
    select jsonb_agg(t order by t ->> 'at' desc) from (
      select jsonb_build_object(
        'player', p.id, 'name', coalesce(p.username, p.name), 'avatar', p.avatar,
        'last', l.body, 'at', l.created_at, 'last_mine', l.from_founder,
        'unread', (select count(*) from support_messages u where u.player_id = p.id and not u.from_founder and not u.seen),
        'count', (select count(*) from support_messages u where u.player_id = p.id)) t
      from players p
      join lateral (select * from support_messages m where m.player_id = p.id order by m.created_at desc limit 1) l on true
      order by l.created_at desc limit 200) x), '[]'::jsonb));
end $$;

-- Founder: one conversation; the player's messages are now read.
create or replace function founder_support_thread(p_pass text, p_player uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c text := founder_check(p_pass);
  res jsonb;
begin
  if c <> 'ok' then return jsonb_build_object('error', c); end if;
  select jsonb_build_object(
    'name', (select coalesce(username, name) from players where id = p_player),
    'messages', coalesce((select jsonb_agg(jsonb_build_object('id', m.id, 'mine', m.from_founder, 'body', m.body, 'at', m.created_at, 'seen', m.seen) order by m.created_at)
                          from (select * from support_messages where player_id = p_player order by created_at desc limit 200) m), '[]'::jsonb))
  into res;
  update support_messages set seen = true where player_id = p_player and not from_founder and not seen;
  return res;
end $$;

-- 'ok' | 'empty' | 'long' | 'player' | a founder_check answer
create or replace function founder_support_reply(p_pass text, p_player uuid, p_body text) returns text
language plpgsql security definer set search_path = public as $$
declare c text := founder_check(p_pass);
  b text := btrim(coalesce(p_body, ''));
begin
  if c <> 'ok' then return c; end if;
  if not exists (select 1 from players where id = p_player) then return 'player'; end if;
  if b = '' then return 'empty'; end if;
  if length(b) > 1000 then return 'long'; end if;
  insert into support_messages(player_id, from_founder, body) values (p_player, true, b);
  return 'ok';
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
grant execute on function stats_ping(uuid, text, int, text, boolean, jsonb, text) to anon, authenticated;
grant execute on function stats_play(uuid, text, int, text, text, text, text, int) to anon, authenticated;
grant execute on function stats_play(uuid, text, int, text, text, text, text, int, int, int, int, text) to anon, authenticated;
grant execute on function stats_play(uuid, text, int, text, text, text, text, int, int, int, int, text, text, text) to anon, authenticated;
grant execute on function streak_claim(uuid, text, text, text, int) to anon, authenticated;
grant execute on function leaderboard(uuid, text, text, text, text, text) to anon, authenticated;
grant execute on function founder_stats(text, text) to anon, authenticated;
grant execute on function founder_change_pass(text, text) to anon, authenticated;
grant execute on function push_subscribe(uuid, jsonb) to anon, authenticated;
grant execute on function push_unsubscribe(text) to anon, authenticated;
grant execute on function push_remind(uuid, jsonb, boolean, text) to anon, authenticated;
-- remind_due and remind_gone are for the remind edge function only.
grant execute on function remind_due(), remind_gone(text[]) to service_role;
grant execute on function username_available(text), claim_username(uuid, text, int) to anon, authenticated;
grant execute on function link_recovery(uuid), recover_player() to authenticated;
grant execute on function my_recovery(uuid) to anon, authenticated;
grant execute on function log_ref_open(text, text, text), record_referral(uuid, text, text), my_invites(uuid) to anon, authenticated;
grant execute on function claim_timeout(text, uuid) to anon, authenticated;
grant execute on function challenge_state(uuid) to anon, authenticated;
grant execute on function support_send(uuid, text), support_thread(uuid, boolean) to anon, authenticated;
grant execute on function founder_support(text), founder_support_thread(text, uuid), founder_support_reply(text, uuid, text) to anon, authenticated;
grant execute on function founder_referrers(text) to anon, authenticated;
-- The edge function uses the service role.
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant execute on function founder_push_list(text) to service_role;
    grant execute on function founder_push_done(text, text, int, text[]) to service_role;
    grant execute on function broadcast_take(), broadcast_done(bigint, int, text[]) to service_role;
  end if;
end $$;
