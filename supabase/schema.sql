-- Run this in Supabase Dashboard > SQL Editor
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  booking_ref text not null,
  trip_type text not null,
  pickup_city text not null,
  drop_city text,
  pickup_address text,
  drop_address text,
  travel_date date not null,
  travel_time text not null,
  return_date date,
  vehicle text not null,
  passengers int default 1,
  distance_km numeric,
  estimated_fare numeric,
  customer_name text not null,
  phone text not null,
  notes text,
  status text not null default 'New',
  created_at timestamptz default now()
);

create table if not exists complaints (
  id uuid primary key default gen_random_uuid(),
  ticket_ref text not null,
  name text not null,
  phone text not null,
  booking_ref text,
  category text not null,
  message text not null,
  status text not null default 'Open',
  created_at timestamptz default now()
);

alter table public.bookings enable row level security;
alter table public.complaints enable row level security;

-- Website forms may be submitted with either an anonymous or admin session
drop policy if exists "public insert bookings" on public.bookings;
drop policy if exists "public insert complaints" on public.complaints;
create policy "public insert bookings" on public.bookings for insert to anon, authenticated with check (true);
create policy "public insert complaints" on public.complaints for insert to anon, authenticated with check (true);

-- Logged-in admin can read and update
drop policy if exists "admin read bookings" on public.bookings;
drop policy if exists "admin update bookings" on public.bookings;
drop policy if exists "admin read complaints" on public.complaints;
drop policy if exists "admin update complaints" on public.complaints;
create policy "admin read bookings" on public.bookings for select to authenticated using (true);
create policy "admin update bookings" on public.bookings for update to authenticated using (true);
create policy "admin read complaints" on public.complaints for select to authenticated using (true);
create policy "admin update complaints" on public.complaints for update to authenticated using (true);

grant usage on schema public to anon, authenticated;
grant insert on public.bookings, public.complaints to anon, authenticated;
grant select, update on public.bookings, public.complaints to authenticated;

-- Then: Authentication > Users > Add user (your admin email + password)
