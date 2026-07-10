-- Run this in Supabase SQL Editor to set up the appointments table

create table if not exists appointments (
  id               uuid        primary key default gen_random_uuid(),
  name             text        not null,
  phone            text        not null,
  email            text        not null,
  service          text        not null,
  stylist          text        not null,
  date             text        not null,
  time             text        not null,
  special_requests text,
  status           text        not null default 'pending',
  created_at       timestamptz not null default now()
);

-- Enable Row Level Security
alter table appointments enable row level security;

-- Allow anonymous users to insert (booking form on the website)
create policy "anon_insert" on appointments
  for insert to anon with check (true);

-- Allow anonymous users to read all rows (admin panel)
create policy "anon_select" on appointments
  for select to anon using (true);

-- Allow anonymous users to update status (admin panel actions)
create policy "anon_update" on appointments
  for update to anon using (true);

-- Allow anonymous users to delete (admin panel "Clear All")
create policy "anon_delete" on appointments
  for delete to anon using (true);
