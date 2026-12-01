# Places API (server/)

Express + Mongoose API for the Exciting Places Visited app.

## Run it

```bash
cd server
npm install
npm start        # API on http://localhost:5001
```

The frontend (Vite) proxies `/api` to `http://localhost:5001` in dev,
so run the API first, then `npm run dev` in the repo root.

## Environment

Copy `.env.example` (repo root) to `server/.env` and fill it in.
Never commit `.env` — it holds secrets.

| Variable | Required? | What it does |
| --- | --- | --- |
| `MONGODB_URI` | No — but needed to persist | MongoDB Atlas connection string. Without it the API runs in **dev-fallback mode**: it serves the seed data from memory and anything added through the forms is lost when the server restarts. |
| `CLOUDINARY_CLOUD_NAME` | No | Enables photo upload. All three Cloudinary vars must be set. |
| `CLOUDINARY_API_KEY` | No | See above. |
| `CLOUDINARY_API_SECRET` | No | See above. |
| `PORT` | No (default 5001) | Port the API listens on. |

## Seed the database

```bash
cd server
npm run seed
```

Requires `MONGODB_URI`. Wipes the `places` and `stops` collections,
then loads the 4 seed places (Watamu with its 7 real stops; Lelan,
Eldoret, Nairobi as placeholders). Safe to re-run.

## Endpoints

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/api/health` | `{ ok: true }` |
| GET | `/api/status` | Mode (`mongodb` or `dev-fallback`) and whether Cloudinary is configured |
| GET | `/api/places` | All places, each with a `stopCount` |
| GET | `/api/places/:id` | One place with its `stops` |
| POST | `/api/places` | Create a place (`name` required) |
| POST | `/api/places/:id/stops` | Add a stop to a place (`title` required) |
| POST | `/api/upload` | Upload a photo (multipart field `image`). Returns `{ url }`. Needs Cloudinary configured — otherwise it answers 503 and the form falls back to an image URL. |

## Photos

Photos are uploaded to Cloudinary; only the returned URL is stored in
MongoDB. Nothing is stored as a file on the server. Cloudinary free:
25 credits/month, no card required.
