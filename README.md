# CryptoTrybe

Landing page for CryptoTrybe — React + Vite + Vike (full SSR) + Tailwind CSS, implemented from the Figma desktop and mobile designs.

## Scripts

```bash
npm install
npm run dev      # SSR dev server
npm run build    # production build (also produces Vercel output)
npm run prod     # build + start Node server (self-host)
```

## Deploy to Vercel

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for full steps (Git or CLI, env vars, verification).

Short version: push to GitHub → import in Vercel → set `GOOGLE_*` env vars → deploy.

## Stack

- **Vike** — SSR / routing
- **React 19** + **Vite 8**
- **Hono** — production server
- **Tailwind CSS 4**
- **vite-plugin-vercel** — Vercel SSR adapter
- **Google Sheets** — waitlist / newsletter storage

## Waitlist → Google Sheets

The Citizens “Join the Waitlist” and footer newsletter forms `POST` to `/api/waitlist`, which appends a row to a spreadsheet.

1. In [Google Cloud Console](https://console.cloud.google.com/), create a project (or pick one) and enable the **Google Sheets API**.
2. Create a **service account**, download a JSON key.
3. Create a Google Sheet. Put headers in row 1: `timestamp` | `email` | `source`.
4. Share the sheet with the service account email as **Editor**.
5. Copy [`.env.example`](.env.example) to `.env` and fill in:
   - `GOOGLE_SHEET_ID` — from the sheet URL (`/d/<THIS_ID>/edit`)
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL` — `client_email` from the JSON key
   - `GOOGLE_PRIVATE_KEY` — `private_key` from the JSON key (keep `\n` escapes)

Each signup stores ISO timestamp, email, and source (`citizens-waitlist` or `footer-newsletter`).

Desktop frame: [Desktop - 1](https://www.figma.com/design/0sJGfJj6vdpUjzQA0UjDVs/CryptoTrybe--Copy-?node-id=2-5)  
Mobile frame: [iPhone 17 - 1](https://www.figma.com/design/0sJGfJj6vdpUjzQA0UjDVs/CryptoTrybe--Copy-?node-id=79-13)
