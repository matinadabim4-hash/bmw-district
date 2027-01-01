# BMW District

A bilingual-ready BMW enthusiast website starter built with Next.js, TypeScript, Tailwind CSS and Supabase.

## Included
- Dark/blue responsive landing page and BMW garage
- BMW M4 F82 and M3 F80 starter records
- Vehicle detail pages and technical specification rendering
- Starter comparison interface
- Supabase PostgreSQL schema, favorites table, media table and row-level security policies
- Admin route placeholder and production setup notes
- Prepared `model_3d_url` field for GLB/GLTF model assets

## Run locally
1. Install Node.js 20 or later.
2. Copy `.env.example` to `.env.local`.
3. Create a Supabase project and fill in the public URL and anon key.
4. Run `supabase/schema.sql` in the Supabase SQL Editor.
5. Install and start:

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Important production work still required
This is a working frontend/database starter, not a finished production platform:
- Add authenticated admin sign-in and server-side admin authorization.
- Build admin CRUD forms for vehicles, media, articles and reviews.
- Add bilingual route/content switching and RTL-specific layout refinements.
- Connect comparison and favorites to live Supabase queries.
- Add upload flows for images and optimized GLB/GLTF assets.
- Add a real licensed 3D model for each vehicle. The viewer cannot be populated without a suitable asset.
- Verify technical facts and cite reliable sources before publishing.
- Add moderation, rate limiting, backups, analytics and deployment configuration.

## Admin bootstrap
After creating your own account, promote it to admin from the Supabase SQL editor:

```sql
insert into public.profiles (id, display_name, role)
select id, 'Site Admin', 'admin'
from auth.users
where email = 'YOUR_EMAIL'
on conflict (id) do update set role = 'admin';
```

Do not put `SUPABASE_SERVICE_ROLE_KEY` in any `NEXT_PUBLIC_` variable or browser-side code.

## Branding
BMW District is an independent fan/enthusiast project and is not affiliated with BMW AG. BMW trademarks belong to their respective owners.
