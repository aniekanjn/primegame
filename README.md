# Prime Games: small games, big little wins

An installable phone app (PWA) that holds all our games. It installs as **Prime Games** (Pip, the
lavender character, on a dark tile); inside, the app calls itself **Prime**. Players pick a
**username** once (3–15 lowercase letters, numbers or _; shown as @name everywhere; it can't be
changed later), then pick a game. Every game shares the same name, avatar, settings, scores and
room codes.

Games today:
- **Guessing**: guess the secret number (formerly the stand-alone "Prime" app).
- **XO**: three in a row against the computer (Easy, Medium, Hard), a friend on the same phone, or a friend online.
- **Walls**: race your piece to the far row, dropping walls to slow the other side. Against the
  computer (Easy, Medium, Hard), a friend on the same phone, or a friend online. Board 5×5, 7×7 or 9×9.

Home shows the games in a two-column grid. With an odd number of games the last space is a
"More games coming" tile; with an even number it becomes a slim row under Play with a friend.

Single player works with no internet. Players of the old Prime app keep their name and scores.

## Install on a phone
- **iPhone (Safari):** open the link → Share button → **Add to Home Screen** → Add.
- **Android (Chrome):** open the link → tap **Install** (or ⋮ menu → **Add to Home screen / Install app**).

**The install pop-up.** Each time someone opens the link in a browser instead of the installed app,
a pop-up offers to install it, and keeps coming back until the app is installed: once when the app
opens and again after every finished game (on Home, Scores, Settings or a game's start page, never
during onboarding, a live game, a room or the founder page). Android Chrome gets one **Install now**
button that opens the phone's own install dialog. iPhone gets the Share → Add to Home Screen steps
(iPhones don't let a page install itself). Inside Instagram, Facebook or TikTok it asks to open the
link in Chrome or Safari first. It stops once the app is really installed (opened from the Home Screen or installed from the pop-up).
**I already have it** only quiets it until the app is next opened. Code: `src/app/install.ts` and
`src/ui/InstallSheet.tsx`.

**Updates arrive by themselves.** Nobody needs to reinstall. The app looks for a new version every
time it opens or comes back to the front (and every 30 minutes), and switches to it on a calm screen
(Home, Scores, Settings, a game's start page), never in the middle of a game or a room. Only the
home-screen icon and name are fixed by the phone at install time (iPhone). `<html data-build>` shows
which build a phone runs. Code: `src/app/update.ts`.

**Fits every screen.** `src/ui/frame.ts` scales the 390-wide design to the phone's width, or a touch
smaller when the phone is too short, so nothing is cut off. The empty status-bar strip at the top of
the mock-ups is lifted off, the iPhone home bar is kept clear, and Home's game list scrolls.

## Hosting
Every push to `main` runs the tests, builds the app and publishes it with GitHub Pages
(`.github/workflows/deploy.yml`).

## How it is built
```
src/views/      every screen of the design, ported from the design's .dc.html files
                (markup, styles and keyframes as drawn; the screens feed them data)
src/screens/    what each screen does: app.tsx (Loading, Name, Home, Scores, Settings), invite.tsx,
                online.tsx (Play with a friend), guessing.tsx, xo.tsx
src/ui/         page frame (scales the 390-wide design to the phone), links, avatars
src/app/        router, store (playbox:v1: name, avatar, settings, scores, stamps), online rooms API
src/games/      game rules and tests (guessing/logic.ts, xo/logic.ts, ai.ts, match.ts), registry
supabase/       schema.sql: the shared rooms table and each game's server rules
```
Settings › Text size scales all text (1, 1.13, 1.27). The Animations switch and the phone's Reduce
Motion setting stop every animation.

## Adding a game
1. Port its design screens into `src/views/`, add its rules under `src/games/<id>/` and its
   screens in `src/screens/<id>.tsx`, then add the routes in `src/app/App.tsx`.
2. Add its id to `GameId` in `src/games/types.ts` and one entry to `src/games/registry.ts`.
3. Call `finishRound({ game: id, mode, result, … })` from `src/app/finish.ts` when a round ends,
   and add the game's rows to `pointsFor` in `src/games/points.ts` and `points_for` in the schema.
4. Online play: add `<id>_*` functions to `supabase/schema.sql`, add the id to `hub_game_known`
   and one line to each `case` in the `hub_*` functions, then run the file in Supabase.

## Points, daily streak and leaderboards

Every finished round earns points (the table is on the app's **How points work** page):

| Game | Win | Extra | Draw · loss |
|---|---|---|---|
| Guessing | Easy 10 · Normal 20 · Hard 30 | +5 a try not used | out of tries 2 |
| XO | Easy 10 · Medium 20 | | draw with Hard 15, other draw 5 · loss 1 |
| Walls | Easy 15 · Medium 30 · Hard 45 | +3 a wall not used, +10 under 15 moves | loss 2 |
| Online with a friend | Guessing or XO 25 · Walls 35 | try and wall bonuses | draw 8 · loss 2 |
| Two players on one phone | 0 | | 0 |

At most 300 game points an hour per player. Opening the app each day adds to the **daily
streak**: Day N gives 5 × N points (50 a day from Day 10), plus 50 on Day 7 and 300 on Day 30.
Miss a day and it starts again from Day 1. The "Day N!" pop-up opens on Home until that day
is claimed; its one button, **Claim**, adds the points and closes it. Tapping the streak card
afterwards shows the day as already claimed.

- `src/games/points.ts`: `pointsFor` and `streakPoints` (tested in `points.test.ts`).
- `src/app/finish.ts`: `finishRound` saves the round on the phone (scores, stamps, the last 200
  games for Recent games and All your games, points) and reports it to the server.
- `src/app/streak.ts`: sends the day's streak to the server; offline days are sent later.
- `src/app/leaders.ts`: leaderboards, kept for 60 seconds on the phone.

On the server (`supabase/schema.sql`) the phone only says what happened; the server works out
the points itself, so nobody can send a made-up score:

- `points_for(...)`: the same table as `pointsFor` (a test checks both agree on every case).
- `stats_play(...)`: stores each game with its points in `plays.points`, and when an online
  game ends records both players in `friends`.
- `streak_claim(player, day, time zone, …)`: one row per player per day in `streak_days`.
- `leaderboard(player, game, period, scope, rank, time zone)`: the top 50 plus your own place,
  for all games or one, this week (from Monday) / month / year / all time, everyone (the default) or friends,
  by points or by wins. It returns usernames and avatars only. Invite points count in "all games".

The #1 row is solid purple. Tapping your own rank bar opens a picture of your rank to share or
save (`prime-rank-<username>.png`): dark indigo, or purple when you are #1.

After a session (leaving a game for Home, or "Back to Play online"), Home shows a **game card**
with the score and points, to share or download (`src/app/session.ts`, `src/ui/GameCard.tsx`).
Leaving a game in the middle of a round asks first.

`streak_days` and `friends` are locked like the other tables: only these functions read them.

### Play reminders

Settings has **Play reminders**, on by default. The phone asks for notification permission on a
tap (signing up, claiming the daily streak, or turning the switch on). When Prime has not been
opened for 12 hours, the phone gets a normal notification ("Pip misses you 👀", "Keep your 4-day
streak", …), then again every 12 hours while it stays unopened: about two a day, only between
8:00 and 21:59 on the phone's clock, and none after 30 days away.

How it works: `src/app/remind.ts` saves the phone's push subscription with `push_remind(...)`
(the same `push_subs` row as the new-game heads-up: `news` and `remind` say which it gets). A
pg_cron job, `prime-remind`, calls the `remind` edge function at 7 minutes past every hour; it
asks `remind_due()` for the phones due now (they are marked sent in the same step) and sends.
To stop all reminders: `select cron.unschedule('prime-remind');`

### Usernames, email and invites

- `username_available(u)` / `claim_username(player, u, avatar)`: a username is claimed once, by
  one player. Reserved: prime, admin, support, help, official, primegames, and any name with "admin".
- Settings → **Keep your username safe**: an email code (Supabase Auth, `link_recovery`) lets the
  player get the same username back on a new phone (`recover_player`). Supabase's built-in email
  only sends to the project's team, so set up custom SMTP (Authentication → Emails → SMTP
  settings, e.g. with Resend) before friends can use it.
- **Invite** (`/invite`): a link `…/primegame/?ref=<username>&src=wa|x|ig|more|rank|receipt`.
  `log_ref_open` counts opens (once per phone), and `record_referral` gives the inviter **200
  points** once the new player has a username and has finished their first game. Only the
  inviter gets points. `my_invites` returns opened / joined / points for the Invite screen.

## Play with a friend
Live games: each move has a **2-minute clock** kept by the server (`turn_deadline`; in Guessing,
where both play at once, each player has their own: `deadline_a`, `deadline_b`). When it runs
out either phone calls `claim_timeout(code, player)` and the other player wins the round
("Time's up for @name"). Leaving in the middle of a round gives the friend the game; the leaver's
play is stored with `left_early` and 0 points. There is no Undo or Restart online. Reactions
(😂 😄 😮 😢 😡 👏 🔥 GG) go over Supabase Realtime broadcast on the room's channel and are not
stored; each player can send one every 1.5 seconds.

Runs on a free Supabase project. Its connection details are in `.env.production` (public by
design). Row-level security is on and the app can only call the `hub_*` functions, so nobody can
read another player's secret.

## Founder dashboard

Open `/founder` (for example https://aniekanjn.github.io/primegame/founder) and enter the
founder passcode. It shows players, who is online now (app open in the last 2 minutes), games
per day, which games get played, top players, the latest games, friend matches in progress and every
player. It refreshes every 20 seconds.

How it works: `src/app/stats.ts` pings `stats_ping` when the app opens and every minute while it
is on screen, and calls `stats_play` after each finished game. Both write to the `players` and
`plays` tables, which the public key cannot read. Only `founder_stats(passcode)` returns the
numbers. Ten wrong passcodes lock it for 15 minutes.

Change the passcode from the dashboard (Change passcode), or, if you forget it, in
Supabase → SQL Editor:

```sql
update founder_auth set pass_hash = extensions.crypt('your new passcode', extensions.gen_salt('bf', 10)) where id = 1;
```

### Telling everyone about a new game

"More games coming" on Home has a **Notify me when it's here** button. Phones that say yes (and
allow notifications) are saved in `push_subs`. When a new game is out, open the dashboard and use
**Tell everyone**: the `notify-all` edge function (`supabase/functions/notify-all`) checks the
passcode and sends one push to all of them. The private push key lives in the locked `push_keys`
table, never in this repo. On iPhone, notifications only work once Prime Games is added to the
Home Screen.

## Develop
```
npm install
npm run dev     # local
npm test        # unit tests
npm run build   # production build in dist/
```
