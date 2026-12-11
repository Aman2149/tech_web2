# Tachyon — website (React)

Pure React: React 19 + Vite + TypeScript + React Router + Tailwind v4.
No Next.js — `yarn build` outputs a static `dist/` folder you can host anywhere.

## Run it

```bash
yarn              # install
yarn dev          # http://localhost:5173
yarn build        # typecheck + build to dist/ + sitemap.xml/robots.txt
yarn preview      # serve dist/ locally
yarn lint         # oxlint
```

Deploy: upload the contents of `dist/`.

Copy `.env.example` to `.env` to set `VITE_SITE_URL` (sitemap, JSON-LD) and,
optionally, `VITE_CONTACT_ENDPOINT` (form backend).

## What changed from the Next.js version

| Next.js | React (this app) |
| --- | --- |
| `app/` file routes | `src/App.tsx` (React Router) + `src/pages/` |
| `next/link`, `usePathname` | `Link`, `useLocation` from `react-router` |
| `export const metadata` | `usePageMeta(title, description)` hook |
| `app/sitemap.ts`, `app/robots.ts` | `scripts/generate-seo-files.mjs` (runs after build) |
| `redirects()` in `next.config.ts` | `<Navigate>` routes + real 301s in `vercel.json` |
| `/api/contact` route | `VITE_CONTACT_ENDPOINT`, else opens the visitor's email app |
| Automatic scroll-to-top | `ScrollToTop` component |

Content still lives in `src/lib/content/company.ts` and `pages.ts`.

## Trade-offs to know

- **SEO:** pages render in the browser, not on the server. Google runs JS and
  indexes fine; link previews (WhatsApp, LinkedIn) and some crawlers only see
  the defaults in `index.html`. If that matters, prerender the routes at build
  time (e.g. `vite-plugin-prerender`) or go back to the Next.js version.
- **Hosting:** any static host works, but it must serve `index.html` for every
  path. `vercel.json` handles that on Vercel; on Netlify add
  `public/_redirects` with `/* /index.html 200`.
- **Contact form:** without `VITE_CONTACT_ENDPOINT` it opens a pre-filled
  email instead of sending server-side.

## Open content items

- Founding year: old site says both 2015 and 2013 (using 2015).
- CAGR: old site says both 34% and 35% — confirm, and check SEBI's rules on
  advertising past performance before publishing it.
- Email is still `ca@cstrades.in`; social links are empty until real URLs exist.
- Legal pages are placeholders pending counsel-reviewed text.
