# IMEIhubspot

Interactive product demo for a unified device-theft prevention, IMEI registry and incident-recovery platform.

The app is a **React + Vite + Tailwind** single-page application. An optional **Express + Gemini** API server provides
real investigator chat replies, a registry lookup endpoint, and report persistence.

> This is a demo. Registry data and recovery telemetry are simulated. A banner in the UI makes this explicit.

## Architecture

```
src/                 React SPA (views, components, modals)
src/utils/           Pure logic (case build, IMEI lookup, chat fallback, PDF, storage, format)
src/api/client.ts    Client-side calls to the optional API server (with graceful fallback)
server.js            Express API server (Gemini chat, IMEI lookup, report persistence, static hosting)
data/db.json         Server-side JSON store (created on first run)
public/img/          Local asset images (no remote dependencies)
```

## Run locally

**Prerequisites:** Node.js 18+

1. Install dependencies:

   ```sh
   npm install
   ```

2. (Optional) Set `GEMINI_API_KEY` in `.env.local` to enable real Gemini-backed investigator replies.
   Without a key, replies use the built-in rule-based fallback.

3. Start the API server and Vite dev server together:

   ```sh
   npm run dev
   ```

   - Web app: http://localhost:3000
   - API server: http://localhost:4000 (health: `/api/health`)
   - Vite proxies `/api/*` to the server automatically.

   Run the pieces separately with `npm run dev:web` and `npm run dev:api`.

## Production

```sh
npm run build      # builds dist/
npm start          # serves dist/ + API on http://localhost:4000
```

## Quality

```sh
npm run lint       # TypeScript typecheck (tsc --noEmit)
npm test           # Vitest unit tests (src/**/*.test.ts)
npm run clean      # remove dist/
```

## API endpoints

| Method | Path            | Description                                                     |
| ------ | --------------- | --------------------------------------------------------------- |
| GET    | `/api/health`   | Liveness + whether Gemini is configured                          |
| GET    | `/api/imei/:id` | Registry lookup (normalizes + validates the IMEI format)         |
| POST   | `/api/chat`     | Investigator reply — Gemini-backed, rule-based fallback          |
| POST   | `/api/reports`  | Persist an incident report to `data/db.json`                     |

## Key behaviors

- **Honest IMEI lookup:** unknown IMEIs return `not_found`; nothing is falsely marked "safe to purchase".
- **Real file inputs:** evidence/proof attachments use real `<input type="file">` metadata (name, size).
- **Real PDF export:** the police dossier is generated client-side with jsPDF and downloaded as a real `.pdf`.
- **Local persistence:** devices, active case, timeline and chat survive reloads via `localStorage`.
- **Complete flow:** Select Device → Incident Details → Review & Submit → Active Case (the old stepper skipped steps 3–4).
- **Local images:** all assets are bundled in `public/img/`; no reliance on remote AI Studio URLs.
