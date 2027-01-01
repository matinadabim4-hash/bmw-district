# BMW District

BMW District is an independent BMW enthusiast frontend built with Next.js 14, React and TypeScript.

## Current frontend
- Responsive dark/blue landing page
- English/Persian language toggle with RTL layout
- BMW M3 F80, M4 F82 and M5 F90 showcase cards
- Model search and body-style filters
- Technical-specification detail dialogs
- Side-by-side comparison of up to three models
- Browser-persisted favorites (saved on the current device, not synced to an account yet)
- One interactive BMW M4 3D viewer
- Photo-source and license links on vehicle cards

## Supabase setup
The browser client is initialized in `lib/supabase.ts` using the public environment variables below:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (a Supabase publishable key is accepted here)

Copy `.env.example` to `.env.local` for local development, and add the same variables to the Vercel project's Environment Variables before redeploying. Never put a service-role or secret key in a `NEXT_PUBLIC_*` variable or in client code.

The starter database schema is in the repository-root `schema.sql`. It must be reviewed and run in the Supabase SQL Editor for this project before database-backed features can work. The current website has not yet switched its catalogue, authentication, favorites or admin interface to database-backed operation.

## Local development
Use Node.js 20 or later:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current limitations
- No user sign-in or working admin dashboard yet.
- Favorites currently persist only in the browser on the current device; they are not synced to an account.
- No content management or media uploads.
- The 3D viewer displays one externally hosted BMW M4 model only; it is not a selectable 3D model for every car in the catalogue.
- Vehicle specifications are starter reference values and should be checked against BMW documentation for the exact market, model year and configuration.

## Branding
BMW District is an independent enthusiast project and is not affiliated with BMW AG. BMW trademarks belong to their respective owners.
