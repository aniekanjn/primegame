# Prime: can you guess my number?

An installable phone game (PWA). Friends open the link, then **Add to Home Screen**.
The Prime icon then appears on their phone and opens full screen like any app.
Single player works with no internet.

## Hosting
Every push to `main` builds the game and publishes it with GitHub Pages (`.github/workflows/deploy.yml`).

## Install on a phone
- **iPhone (Safari):** open the link → Share button → **Add to Home Screen** → Add.
- **Android (Chrome):** open the link → tap **Install** (or ⋮ menu → **Add to Home screen / Install app**).

## Turn on "Play with a friend" (one time, about 5 minutes)
1. Make a free account at supabase.com → **New project** (any name, any password, nearest region).
2. In the project: **SQL Editor → New query**, paste all of `supabase/schema.sql`, press **Run**.
3. **Project Settings → API**: copy the **Project URL** and the **anon public** key.
4. On GitHub, in this repository: **Settings → Secrets and variables → Actions → Variables tab → New repository variable**. Add two:
   - `VITE_SUPABASE_URL` = the Project URL
   - `VITE_SUPABASE_ANON_KEY` = the anon public key
5. **Actions** tab → **Publish Prime to GitHub Pages** → **Run workflow**. In about a minute friend mode is on.
   (The anon key is meant to be public. The database only allows the game's own functions,
   and the secret number is never sent to a phone before a round ends.)

## Develop
```
npm install
npm run dev     # local
npm test        # logic tests
npm run build   # production build in dist/
```
