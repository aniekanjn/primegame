# Prime Games: small games, big little wins

An installable phone app (PWA) that holds all our games. It installs as **Prime Games** (Pip, the
lavender character, on a dark tile); inside, the app calls itself **Prime**. Players type their
first name once, then pick a game. Every game shares the same name, avatar, settings, scores and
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
a pop-up offers to install it (once per visit, on Home, Scores, Settings or a game's start page, never
during onboarding, a live game, a room or the founder page). Android Chrome gets one **Install now**
button that opens the phone's own install dialog. iPhone gets the Share → Add to Home Screen steps
(iPhones don't let a page install itself). Inside Instagram, Facebook or TikTok it asks to open the
link in Chrome or Safari first. It stops for good once the phone has the app, or after **I already
have it**. Code: `src/app/install.ts` and `src/ui/InstallSheet.tsx`.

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
src/screens/    what each screen does: app.tsx (Loading, Welcome, Name, Home, Scores, Settings),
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
3. Call `recordResult(id, 'win' | 'lose' | 'draw')` when a round ends.
4. Online play: add `<id>_*` functions to `supabase/schema.sql`, add the id to `hub_game_known`
   and one line to each `case` in the `hub_*` functions, then run the file in Supabase.

## Play with a friend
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
