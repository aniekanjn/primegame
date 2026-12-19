# Prime: can you guess my number?

An installable phone game (PWA). Friends open the link, then **Add to Home Screen**.
The Prime icon then appears on their phone and opens full screen like any app.
Single player works with no internet.

## Hosting
Every push to `main` builds the game and publishes it with GitHub Pages (`.github/workflows/deploy.yml`).

## Install on a phone
- **iPhone (Safari):** open the link → Share button → **Add to Home Screen** → Add.
- **Android (Chrome):** open the link → tap **Install** (or ⋮ menu → **Add to Home screen / Install app**).

## Play with a friend
Friend mode runs on a free Supabase project. Its connection details are in `.env.production`
(public by design), and the database setup is `supabase/schema.sql`: row-level security is on and
the app can only call the game's own functions, so nobody can read the secret number early.

## Develop
```
npm install
npm run dev     # local
npm test        # logic tests
npm run build   # production build in dist/
```
