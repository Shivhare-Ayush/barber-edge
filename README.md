# Atelier & Blade — Boutique Barber Web App

High-conversion boutique barbershop web application built with **Vite + React 19 + TypeScript + Tailwind CSS v4** and **Cloudflare Pages Functions** (`/api/availability`, `/api/booking`, `/api/reviews`) for `$0/mo` serverless edge hosting on `*.pages.dev`.

## Project Structure

- `src/` — React 19 frontend components, single-file theme/shop/feature configs (`src/config/`), and pointer-captured 2D Before/After slider.
- `functions/api/` — Same-origin Cloudflare Pages Functions for Square Bookings availability, booking creation, and edge-cached reviews.
- `public/images/` — Locked hero photography (`hero_wooden_razor_shears_locked.jpg`).
- `docs/` — Full architecture specification, Codex tradeoff reviews, and **Astra on Codex frontend audit** (`docs/042-astra-codex-frontend-audit.md`) detailing pending UI/UX alignment fixes.

## Local Development

```bash
npm ci
npm run dev
```

Open `http://localhost:5173`.

## Production Build & Free Cloudflare Pages Deploy

```bash
npm run lint
npm run build
npx wrangler login
npx wrangler whoami
npx wrangler pages deploy dist --project-name barber-edge
```

Check the account before deploying. The existing project uses `main` as the
production branch. Other branches deploy previews by default. To publish
an approved local build to [the public demo](https://barber-edge.pages.dev/),
append `--branch main` to the deploy command. This sets Cloudflare deployment
metadata without switching Git branches.

The scheduler and Pay in Chair flow simulate bookings locally. Use sample
contact details. The demo sends no messages and requires no Square credentials.

## Current Status & Pending Frontend Refinements

See [docs/042-astra-codex-frontend-audit.md](docs/042-astra-codex-frontend-audit.md) for the prioritized UI/UX audit (floating frosted-pill navbar, centered hero composition, aligned timesheet matrix, and live Square availability wiring).
