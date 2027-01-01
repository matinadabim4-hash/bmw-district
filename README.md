# BMW District

BMW District is an independent BMW enthusiast frontend built with Next.js 14, React and TypeScript.

## Current frontend
- Responsive dark/blue landing page
- English/Persian language toggle with RTL layout
- BMW M3 F80, M4 F82 and M5 F90 showcase cards
- Model search and body-style filters
- Technical-specification detail dialogs
- Side-by-side comparison of up to three models
- Browser-persisted favorites (saved on the current device, not synced to an account)
- One interactive BMW M4 3D viewer
- Photo-source and license links on vehicle cards

## Local development
Use Node.js 20 or later:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Supabase status
A Supabase client helper and a starter SQL schema are present, but the current website does not yet connect its vehicle list, favorites, authentication or admin interface to Supabase. The SQL file is at the repository root as `schema.sql`; review it before applying it to a project. No Supabase project credentials are included in this repository.

The current frontend does not include user sign-in, a working admin dashboard, persistent favorites, content management, or media uploads. Those features require a configured Supabase project and further implementation.

## 3D viewer
The current viewer displays one externally hosted BMW M4 model only. It is not a selectable 3D model for every car in the catalogue. Availability depends on the third-party model host.

## Accuracy and licensing
Vehicle specifications are starter reference values and should be checked against BMW documentation for the exact market, model year and configuration. Image credits and license/source pages are linked on the relevant cards.

## Branding
BMW District is an independent enthusiast project and is not affiliated with BMW AG. BMW trademarks belong to their respective owners.
