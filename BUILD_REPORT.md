# Exciting Places Visited — build report (Tuesday, December 1, 2026)

Built on branch `feature/places-fullstack-mongodb` from master `555f745`,
after Lesley's go-ahead to build it in the watamu repo. **Branch only —
nothing merged to master, no PR opened, nothing deployed.**

## What this is

The watamu repo was a single static travel journal: `src/data.js` held
7 entries from the May–June 2022 coastal trip, rendered as cards. It is
now a general full-stack places app: **places** live in MongoDB, the
frontend fetches them from an Express API, and new places/stops/photos
can be added through forms. Watamu is one place (a card/button) leading
to its own detail page with its 7 stops.

Starting places: **Lelan, Eldoret, Nairobi, Watamu.**

## What changed, file by file

**Frontend — TypeScript conversion (React 18 kept)**
- `src/App.jsx` → `src/App.tsx` — view state, no router: places list →
  place detail → Add Place / Add Stop forms. Fetches from the API.
- `src/index.jsx` → `src/index.tsx` — same entry, now typed, with
  `React.StrictMode`.
- `src/components/Navbar.jsx` → `Navbar.tsx` — title now
  "exciting places visited."
- `src/components/Travel.jsx` → `Travel.tsx` — now takes a typed `Stop`
  prop; keeps the local-image map for the seeded Watamu photos and uses
  full URLs (e.g. Cloudinary) as-is.
- `src/components/PlaceCard.tsx` (new) — a place as a button/card with
  cover photo, region/country, stop count, or a "Details to be added"
  note for placeholders.
- `src/components/PlaceDetail.tsx` (new) — place header + its stops,
  with Back and "+ Add a stop".
- `src/components/AddPlaceForm.tsx`, `AddStopForm.tsx` (new) — forms
  that POST to the API. Photo field offers both a file upload and an
  image-URL paste; if upload is not configured, the upload is skipped
  with a note and the URL is used instead.
- `src/types.ts`, `src/api.ts` (new) — `Place` / `Stop` /
  `PlaceWithStops` types; fetch helpers. API base is `/api` in dev
  (Vite proxy) and `VITE_API_URL` in production.
- `src/vite-env.d.ts` (new) — Vite client types.
- `src/data.js` — **deleted.** It is not runtime data any more; its
  contents live on as seed data in `server/seedData.js`.
- `index.html` — entry is now `/src/index.tsx`; title "Exciting Places
  Visited".
- `vite.config.js` — dev proxy `/api` → `http://localhost:5001`.
- `package.json` — added `typescript`, `@types/react`,
  `@types/react-dom`; `build` is now `tsc --noEmit && vite build`;
  added `typecheck`.
- `tsconfig.json` + `tsconfig.node.json` (new) — strict TypeScript.
- `src/styles.css` — original styles kept; new styles appended for the
  places grid, detail header, forms and buttons. (Pre-existing quirk
  left alone: `.travel--card` references an undefined `--shadow` var.)

**Backend — `server/` (new)**
- `server/index.js` — Express + Mongoose. Endpoints: `GET /api/health`,
  `GET /api/status`, `GET /api/places`, `GET /api/places/:id` (with
  stops), `POST /api/places`, `POST /api/places/:id/stops`,
  `POST /api/upload` (multipart `image` field).
- `server/models.js` — `Place` { name, region, country, description,
  coverImageUrl, googleMapsUrl, isPlaceholder } and `Stop` { placeId,
  title, location, googleMapsUrl, startDate, endDate, description,
  imageUrl }.
- `server/seedData.js` — the seed data. The 7 Watamu stops are copied
  **verbatim** from the original `src/data.js` (titles, dates,
  descriptions, maps links unchanged). Lelan, Eldoret and Nairobi are
  name/location-only placeholders — no dates, descriptions or photos
  were invented for them.
- `server/seed.js` — `npm run seed` in `server/`: wipes and re-loads
  the seed data into MongoDB. Requires `MONGODB_URI`.
- `server/package.json` — express, mongoose, cors, dotenv, multer,
  cloudinary.
- `server/README.md` — API docs, env vars, endpoints, seeding.

**Dev fallback (no Atlas needed to tinker)**
- If `MONGODB_URI` is not set, the API serves the seed data from
  memory and says so on `/api/status` and in a banner in the app.
  Anything added through the forms in this mode is lost on restart —
  this is labelled in the code, the README and the UI.

**Photos**
- When `CLOUDINARY_*` env vars are set, `POST /api/upload` uploads to
  Cloudinary and only the returned URL is stored in MongoDB. When they
  are not set, the endpoint answers 503 and the forms fall back to an
  image URL. No credentials are committed: `.env` is gitignored,
  `.env.example` has placeholders only.

**Docs**
- `README.md` — new "Exciting Places Visited" section at the top and a
  free-tier deployment plan at the bottom.
- `BUILD_REPORT.md` (this file).

## How to run it

```bash
# Frontend + API, dev fallback (no accounts needed)
npm install
cd server && npm install && npm start   # API on http://localhost:5001
cd .. && npm run dev                    # frontend on http://localhost:5173
```

With a database:

```bash
cp .env.example server/.env   # fill in MONGODB_URI (+ Cloudinary keys)
cd server && npm run seed     # load seed data into MongoDB
npm start
```

## What was verified (Dec 1, ~10:25 PST)

- `npm run typecheck` — clean.
- `npm run build` — passes (Vite 8.3.5, 31 modules; the 7 local
  Watamu photos are 3.5–7.2 MB each in the bundle — pre-existing, see
  below).
- API in dev-fallback mode: `/api/health` → `{ok:true}`;
  `/api/status` → `dev-fallback`, Cloudinary `not-configured`;
  `GET /api/places` → 4 places (Watamu, stopCount 7; Lelan, Eldoret,
  Nairobi, stopCount 0, placeholders);
  `GET /api/places/seed-place-0` → Watamu with all 7 stops, titles
  matching the original data exactly.
- `POST /api/places` (201) and `POST /api/places/:id/stops` (201)
  work in fallback mode; `POST /api/places` with an empty name → 400;
  unknown place id → 404; `POST /api/upload` without Cloudinary →
  503 with `CLOUDINARY_NOT_CONFIGURED`.
- `npm run seed` without `MONGODB_URI` refuses with a clear message.
- Vite dev server serves the app and proxies `/api/places` to the
  Express API correctly.
- **Not verified:** anything against real MongoDB Atlas or Cloudinary
  (no accounts exist yet); a browser tap-through of the new pages
  (list → Watamu detail → Add Place / Add Stop forms).

## What is still pending

1. **Lesley creates accounts** — MongoDB Atlas (free M0 cluster) and
   Cloudinary (free plan). Then put the connection string and keys in
   `server/.env`, run `npm run seed`, and confirm the app reads from
   MongoDB (`/api/status` should say `mongodb`).
2. **Real details for Lelan, Eldoret, Nairobi** — dates, descriptions
   and photos, added by Lesley through the Add Stop forms (or sent to
   Kim Jr to seed). Nothing was invented for them.
3. **Deployment** — frontend on Vercel Hobby (free), backend on Render
   free (sleeps after 15 min idle, ~1 min wake), Atlas Free M0
   (512 MB, pauses after 30 days idle), Cloudinary free
   (25 credits/month). Needs Lesley's clicks; nothing deployed yet.
4. **Browser tap-through** — list → detail → forms, mobile + desktop.
5. **Nice-to-have, not done:** the 7 Watamu photos are 3.5–7.2 MB each
   (as they were in the original repo). Cloudinary transformations or
   compressed copies would shrink the bundle a lot. Also: no auth on
   the add forms — anyone with the URL could add a place; a simple
   passcode is a later step if Lesley wants it.
