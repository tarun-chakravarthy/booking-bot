## Booking Bot Australia

Booking Bot is a secure, role-aware carwash booking system tailored for Australian operators and their customers. It ships with a marketing landing page, authentication flows for customers and business owners, and modern UX primitives ready to scale into scheduling and operational tooling.

## Features

- 🇦🇺 **Australian-first experience** – copy, metadata, and flows tuned for Australian audiences.
- 🌗 **System-aware theme toggle** – switch between light and dark modes on any device.
- 📲 **Progressive Web App** – offline-ready via service worker caching and an installable web manifest.
- 🔐 **AWS Amplify-ready auth** – login and registration forms wired to Cognito via Amplify’s modular client.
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

## AWS Amplify Authentication

Authentication is implemented with the `aws-amplify` client so the app can connect directly to a Cognito User Pool. Provide the following environment variables in `.env.local` (and in Amplify Hosting) before starting the dev server:

```env
NEXT_PUBLIC_AWS_REGION=ap-southeast-2
NEXT_PUBLIC_COGNITO_USER_POOL_ID=ap-southeast-2_XXXXXXXXX
NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID=XXXXXXXXXXXXXXXXXXXXXXXXXX
# Optional if you use Federated Identity:
NEXT_PUBLIC_IDENTITY_POOL_ID=ap-southeast-2:xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

The registration form sends `preferred_username` and optional contact details to Cognito; it also includes the selected role in client metadata for downstream triggers. Update your Cognito configuration (and custom attributes if needed) before deploying.

## PWA Notes

- The PWA manifest is defined in `app/manifest.ts` and served automatically by Next.js.
- A service worker (`public/sw.js`) caches the marketing and auth routes for offline access in production builds.
- Ensure icons in `public/` are updated to match brand requirements before deploying.

## Project Structure Highlights

- `app/page.tsx` – Australian-focused marketing landing page with feature highlights.
- `app/(auth)/` – Auth route group housing the login and role-aware registration pages.
- `components/ui/` – Base UI primitives, including the shared theme toggle.
- `lib/amplifyClient.ts` – Centralised Amplify configuration helper used by the app shell.
- `lib/` & `types/` – Utilities and shared domain types prepared for upcoming booking features.

## Deployment

Deploy to any Next.js-compatible host (e.g. Vercel, Netlify, Render). For full PWA support, deploy with HTTPS and production builds (`yarn build && yarn start`) so the service worker registers successfully.
