# Prime Games: all your games in one box

An installable phone app (PWA) that holds all our games. It installs as **Prime Games** (the
waving mascot icon); inside, the app calls itself **Prime**. Players type their first name once,
then pick a game. Every game shares the same name, settings, scores page and room codes.

Games today:
- **Guessing**: guess the secret number (formerly the stand-alone "Prime" app).
- **XO**: three in a row against the computer (Easy, Medium, Hard), a friend on the same phone, or a friend online.

Single player works with no internet. Players of the old Prime app keep their name and scores.

## Install on a phone
- **iPhone (Safari):** open the link → Share button → **Add to Home Screen** → Add.
- **Android (Chrome):** open the link → tap **Install** (or ⋮ menu → **Add to Home screen / Install app**).

## Hosting
Every push to `main` runs the tests, builds the app and publishes it with GitHub Pages
(`.github/workflows/deploy.yml`).

## How it is built
```
src/app/        the hub: router, screens (Welcome, Games, Scores, Settings, Friends),
                shell (Sheet, Toggle, CodeInput, TabBar…), store (playbox:v1), online (rooms API)
src/games/      registry.ts (the list of games), types.ts, and one folder per game
supabase/       schema.sql: the shared rooms table and each game's server rules
```
A game may import from `src/app`, never from another game. The app only knows games through
`src/games/registry.ts`.

## Adding a game
1. Create `src/games/<id>/` with its screens, logic and tests (default export = its routes).
2. Add its id to `GameId` in `src/games/types.ts` and one entry to `src/games/registry.ts`.
3. Call `recordResult(id, 'win' | 'lose' | 'draw')` when a round ends.
4. Online play: add `<id>_*` functions to `supabase/schema.sql`, add the id to `hub_game_known`
   and one line to each `case` in the `hub_*` functions, then run the file in Supabase.

It then appears on Games, Scores, Settings and Friends by itself, with a "New game" note.

## Play with a friend
Runs on a free Supabase project. Its connection details are in `.env.production` (public by
design). Row-level security is on and the app can only call the `hub_*` functions, so nobody can
read another player's secret.

## Develop
```
npm install
npm run dev     # local
npm test        # unit tests
npm run build   # production build in dist/
```
