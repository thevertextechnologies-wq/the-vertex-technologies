# Deploying to Vercel

The site is live on Vercel with the custom domain `www.thevertextechnologies.com`.
Pushes to `main` deploy to production.

## Build settings

`vercel.json` already sets everything:

- Framework Preset: **Other**
- Build Command: `npm run build`
- Output Directory: `dist`
- `cleanUrls: true`, `trailingSlash: false`

`npm run build` runs three steps:

1. `generate-sitemap.js` writes `public/sitemap.xml`
2. `vite build` builds the SPA into `dist/`
3. `postbuild` runs `scripts/prerender-seo.mjs`, which writes a static
   `index.html` per route (title, meta, canonical, Open Graph, JSON-LD, blog and
   country page content) plus `dist/404.html`

Run `npm run build` locally before pushing to `main`.

## Serverless function

`api/send-email.ts` handles the contact, business and institute forms and sends
mail through the Gmail API. Add these under Vercel → Project → Settings →
Environment Variables (see `.env.example`):

- `GMAIL_CLIENT_ID`
- `GMAIL_CLIENT_SECRET`
- `GMAIL_REFRESH_TOKEN`
- `GMAIL_SENDER`
- `GMAIL_RECEIVER`

Redeploy after changing them.

## Geo redirects

`middleware.ts` runs as Vercel Routing Middleware. On `/` it uses the
`x-vercel-ip-country` header to send visitors from the UAE, Canada and the US to
`/ae`, `/ca` and `/us`. `?region=ae|ca|us|global` overrides this and stores the
choice in the `vx_region` cookie. Test it with `vercel dev`.

## Adding a page

1. Add the route file under `src/routes/`
2. Add its URL to `SITEMAP_ROUTES` in `generate-sitemap.js`
3. Add it to the route list in `scripts/prerender-seo.mjs` so it gets static HTML
