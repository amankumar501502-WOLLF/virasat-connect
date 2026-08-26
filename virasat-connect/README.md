# Virasat Connect — Frontend

Frontend for **SIH26195 · Heritage & Culture** — a crowdsourced heritage mapping and
preservation-alert platform. Built with React + Vite + React Router + Leaflet.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

The app runs **standalone out of the box** with realistic demo data — no backend required
to explore the UI, submit a report, view the map, or use the moderator dashboard.

## Connect your real backend

Once your Express/MongoDB backend (from the implementation plan) is running:

1. Copy `.env.example` to `.env`
2. Set `VITE_API_BASE_URL` to your backend's URL, e.g. `http://localhost:5000/api`
3. Restart `npm run dev`

The app automatically switches from demo data to live API calls — no code changes needed.
See `src/api.js` for the three endpoints it expects: `GET /reports`, `POST /reports`, and
`PATCH /reports/:id`.

## Pages

| Route | Purpose |
|---|---|
| `/` | Landing page with live stats and how-it-works |
| `/report` | Citizen reporting form (photo, GPS, category, condition) |
| `/map` | Interactive Leaflet map, color-coded by condition, with filters |
| `/gallery` | Public gallery of verified sites |
| `/admin` | Moderator dashboard to verify/escalate reports |

## Deploy

Build with `npm run build`, then deploy the `dist/` folder to **Vercel** or **Netlify**
(both have a free tier and deploy straight from a GitHub repo). Set `VITE_API_BASE_URL`
as an environment variable in your hosting dashboard so it points to your deployed backend.

## Design notes

- Palette: paper ground, deep indigo for authority/navigation, marigold for actions,
  with forest/marigold/brick used consistently for good/at-risk/damaged status.
- Signature element: the carved "seal" mark — used as the logo and as a verification stamp.
- Typography: Fraunces (display) paired with Work Sans (body) and JetBrains Mono (data/labels).
