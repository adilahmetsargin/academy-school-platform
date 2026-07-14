create extension if not exists "pgcrypto";

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.staff (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  image_url text not null,
  "order" int not null default 0
);

create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  caption text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.announcements enable row level security;
alter table public.staff enable row level security;
alter table public.gallery enable row level security;
alter table public.contact_messages enable row level security;

create policy "Public can read announcements" on public.announcements for select using (true);
create policy "Public can read staff" on public.staff for select using (true);
create policy "Public can read gallery" on public.gallery for select using (true);
create policy "Anyone can submit contact messages" on public.contact_messages for insert with check (true);

create policy "Authenticated users manage announcements" on public.announcements for all to authenticated using (true) with check (true);
create policy "Authenticated users manage staff" on public.staff for all to authenticated using (true) with check (true);
create policy "Authenticated users manage gallery" on public.gallery for all to authenticated using (true) with check (true);
create policy "Authenticated users manage messages" on public.contact_messages for all to authenticated using (true) with check (true);
