## Booking Bot Australia

Booking Bot is a secure, role-aware carwash booking system tailored for Australian operators and their customers. It ships with a marketing landing page, authentication flows for customers and business owners, and modern UX primitives ready to scale into scheduling and operational tooling.

## Features

- 🇦🇺 **Australian-first experience** – copy, metadata, and flows tuned for Australian audiences.
- 🌗 **System-aware theme toggle** – switch between light and dark modes on any device.
- 📲 **Progressive Web App** – offline-ready via service worker caching and an installable web manifest.
- 🔐 **Role-based auth scaffolding** – dedicated login and registration forms for customers and business owners.
- 🧱 **Composable UI kit** – reusable Button, Input, Card components and layout primitives for rapid iteration.

## Getting Started

Install dependencies (includes `next-themes` for theming support):

```bash
yarn install
```

Run the development server:

```bash
yarn dev
```

Visit [http://localhost:3000](http://localhost:3000) to explore the marketing site, authentication flows, and theme toggle.

## PWA Notes

- The PWA manifest is defined in `app/manifest.ts` and served automatically by Next.js.
- A service worker (`public/sw.js`) caches the marketing and auth routes for offline access in production builds.
- Ensure icons in `public/` are updated to match brand requirements before deploying.

## Project Structure Highlights

- `app/page.tsx` – Australian-focused marketing landing page with feature highlights.
- `app/(auth)/` – Auth route group housing the login and role-aware registration pages.
- `components/ui/` – Base UI primitives, including the shared theme toggle.
- `lib/` & `types/` – Utilities and shared domain types prepared for upcoming booking features.

## Deployment

Deploy to any Next.js-compatible host (e.g. Vercel, Netlify, Render). For full PWA support, deploy with HTTPS and production builds (`yarn build && yarn start`) so the service worker registers successfully.
