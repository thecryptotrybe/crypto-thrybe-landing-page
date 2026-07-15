# Deploy CryptoTrybe to Vercel

This app is Vike SSR + Hono (`+server.ts`) and is wired for Vercel via [`vite-plugin-vercel`](https://vike.dev/vercel).

## Prerequisites

1. A [Vercel](https://vercel.com) account
2. This repo on GitHub / GitLab / Bitbucket (recommended), **or** Vercel CLI
3. Google Sheets waitlist credentials ready (see [README.md](README.md#waitlist--google-sheets))

## Environment variables

In the Vercel project → **Settings → Environment Variables**, add for **Production** (and Preview if you want waitlist on preview deploys):

| Name | Notes |
|------|--------|
| `GOOGLE_SHEET_ID` | Spreadsheet ID from the sheet URL |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Service account `client_email` |
| `GOOGLE_PRIVATE_KEY` | Full PEM from the JSON key. Keep `\n` escapes, or paste the real multiline key and let Vercel store it as a multiline value |
| `GOOGLE_SHEET_RANGE` | Optional. Default: `Sheet1!A:C` |

Do **not** commit `.env`. Use [.env.example](.env.example) locally only.

**Private key tip:** if Sheets appends fail after deploy, the key’s newlines were often flattened. Prefer pasting the key with real newlines in the Vercel UI, or keep literal `\n` sequences in a single-line value (the server already expands `\n`).

## Option A — Deploy with Git (recommended)

1. Push this repository to GitHub.
2. In Vercel: **Add New… → Project** → import the repo.
3. Leave framework preset as **Other** / detected settings. This repo’s [`vercel.json`](vercel.json) sets:
   - Install: `npm install`
   - Build: `npm run build`
4. Add the environment variables above **before** the first production deploy (or redeploy after saving them).
5. Click **Deploy**.

After a successful build, Vercel serves SSR pages and `/api/waitlist` from the Hono app.

## Option B — Deploy with Vercel CLI

```bash
npm install -g vercel
# from the project root
vercel          # preview
vercel --prod   # production
```

Link the project when prompted. Set env vars either in the dashboard or:

```bash
vercel env add GOOGLE_SHEET_ID
vercel env add GOOGLE_SERVICE_ACCOUNT_EMAIL
vercel env add GOOGLE_PRIVATE_KEY
```

Then redeploy: `vercel --prod`.

## Local check before deploy

```bash
npm install
npm run build   # should finish with "Creating Vercel bundles..."
npm run prod    # optional: Node self-host smoke test
```

A successful build writes Vercel’s Build Output API under `.vercel/output` (gitignored), including a Node serverless function that serves SSR and `/api/waitlist`.

## Verify after deploy

1. Open the production URL — homepage should SSR (view page source; content is in HTML).
2. Submit **Join the Waitlist** with a test email.
3. Confirm a new row in your Google Sheet (`timestamp`, `email`, `citizens-waitlist` or `footer-newsletter`).

If waitlist returns “not configured”, env vars are missing on that Vercel environment.  
If it returns a generic save error, check Sheets API is enabled, the sheet is shared **Editor** with the service account, and `GOOGLE_PRIVATE_KEY` is valid.

## Project files involved

| File | Role |
|------|------|
| [`vite.config.ts`](vite.config.ts) | Registers `vercel()` from `vite-plugin-vercel` |
| [`+server.ts`](+server.ts) | Universal server entry (`app.fetch`) |
| [`server/hono.ts`](server/hono.ts) | Hono + `/api/waitlist` + Vike |
| [`vercel.json`](vercel.json) | Install/build commands for Vercel |
| [`.gitignore`](.gitignore) | Ignores `.vercel/`, `.env` |

## Notes

- Hobby (free) Vercel is enough for this landing page; functions may cold-start.
- Keep using `npm run dev` locally; Vercel adapters are for production builds.
- Custom domain: Vercel project → **Settings → Domains**.
