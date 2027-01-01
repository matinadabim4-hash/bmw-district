create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'member' check (role in ('member','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  brand text not null default 'BMW',
  model text not null,
  generation text not null,
  year_start int,
  year_end int,
  hero_image text,
  model_3d_url text,
  summary_fa text,
  summary_en text,
  specs jsonb not null default '{}'::jsonb,
  history_fa text,
  history_en text,
  engineering_fa text,
  engineering_en text,
  ownership_fa text,
  ownership_en text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.vehicle_media (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid not null references public.vehicles(id) on delete cascade,
  media_type text not null check (media_type in ('image','video','model3d')),
  storage_path text not null,
  caption_fa text,
  caption_en text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid not null references public.vehicles(id) on delete cascade,
  title_fa text,
  title_en text,
  body_fa text,
  body_en text,
  author_id uuid references auth.users(id) on delete set null,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  vehicle_id uuid not null references public.vehicles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_id, vehicle_id)
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin'); $$;

alter table public.profiles enable row level security;
alter table public.vehicles enable row level security;
alter table public.vehicle_media enable row level security;
alter table public.reviews enable row level security;
alter table public.favorites enable row level security;

create policy "profiles read own" on public.profiles for select using (auth.uid() = id or public.is_admin());
drop policy if exists "profiles update own name" on public.profiles;
create policy "profiles update own name" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
-- Members may edit their display name, but must never grant themselves admin privileges.
revoke update on public.profiles from anon, authenticated;
grant update (display_name) on public.profiles to authenticated;
create policy "public read published vehicles" on public.vehicles for select using (published or public.is_admin());
create policy "admin manage vehicles" on public.vehicles for all using (public.is_admin()) with check (public.is_admin());
create policy "public read media for published vehicles" on public.vehicle_media for select using (
  exists(select 1 from public.vehicles v where v.id = vehicle_id and (v.published or public.is_admin()))
);
create policy "admin manage media" on public.vehicle_media for all using (public.is_admin()) with check (public.is_admin());
create policy "public read published reviews" on public.reviews for select using (published or public.is_admin());
create policy "admin manage reviews" on public.reviews for all using (public.is_admin()) with check (public.is_admin());
create policy "users manage own favorites" on public.favorites for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

insert into public.vehicles (slug, brand, model, generation, year_start, year_end, summary_fa, summary_en, specs, published)
values
('m4-f82','BMW','M4','F82',2014,2020,
'کوپه اسپرت بخش M با موتور شش سیلندر خطی S55 و دو توربوشارژر؛ ترکیبی از عملکرد جدی و هندلینگ دیفرانسیل عقب.',
'An M Division sports coupe powered by the twin-turbo S55 inline-six, combining serious performance with rear-wheel-drive dynamics.',
'{"engine":"3.0L Twin-Turbo Inline-6 (S55)","power":"431 hp","torque":"550 Nm","transmission":"6MT / 7-speed M DCT","drivetrain":"RWD","production":"2014–2020"}'::jsonb,true),
('m3-f80','BMW','M3','F80',2014,2018,
'سدان اسپرت نسل F80 با پیشرانه S55؛ چهاردر و کاربردی‌تر با DNA بخش M.',
'The F80-generation performance sedan, powered by the S55 and pairing four-door practicality with M DNA.',
'{"engine":"3.0L Twin-Turbo Inline-6 (S55)","power":"431 hp","torque":"550 Nm","drivetrain":"RWD","production":"2014–2018"}'::jsonb,true)
on conflict (slug) do nothing;
