/*
  Reservations

  - Each user only sees and changes their own reservations (Row Level Security).
  - Reservations are created and cancelled only through functions, so the rules
    (opening hours, capacity per time slot, cancellation deadline) are enforced
    in the database and cannot be skipped by calling the API directly.
  - Capacity is checked under an advisory lock per location/date/time, so two
    simultaneous bookings cannot both take the last seats.
*/

create table if not exists locations (
  id text primary key,
  name text not null,
  seats integer not null check (seats > 0)
);

insert into locations (id, name, seats) values
  ('saarbruecken', 'Saarbrücken', 40),
  ('trier', 'Trier', 32),
  ('kaiserslautern', 'Kaiserslautern', 28)
on conflict (id) do nothing;

alter table locations enable row level security;
create policy "Standorte sind öffentlich" on locations for select to anon, authenticated using (true);

create table if not exists reservations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  location_id text not null references locations(id),
  name text not null check (char_length(name) between 2 and 80),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text,
  guests integer not null check (guests between 1 and 8),
  date date not null,
  time time not null,
  notes text check (char_length(notes) <= 500),
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists reservations_slot_idx on reservations (location_id, date, time) where status = 'confirmed';
create index if not exists reservations_user_idx on reservations (user_id);

alter table reservations enable row level security;

create policy "Eigene Reservierungen sehen"
  on reservations for select to authenticated
  using (auth.uid() = user_id);
-- No insert/update/delete policies: writes go through the functions below.

create or replace function public.is_valid_slot(p_date date, p_time time)
returns boolean
language sql
immutable
as $$
  select case extract(isodow from p_date)
    when 1 then false                                                   -- Monday closed
    when 6 then p_time between '12:00' and '21:00'                       -- weekend
    when 7 then p_time between '12:00' and '21:00'
    else p_time between '12:00' and '13:30' or p_time between '18:00' and '21:00'
  end
  and extract(minute from p_time) in (0, 30);
$$;

create or replace function public.create_reservation(
  p_name text, p_email text, p_phone text, p_guests integer,
  p_location text, p_date date, p_time time, p_notes text
)
returns reservations
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  capacity integer;
  booked integer;
  result reservations;
begin
  if uid is null then raise exception 'not_authenticated'; end if;

  if not is_valid_slot(p_date, p_time)
     or (p_date + p_time) < (now() at time zone 'Europe/Berlin') + interval '1 hour'
     or p_date > current_date + 60 then
    raise exception 'invalid_slot';
  end if;

  -- Serialize bookings for the same slot
  perform pg_advisory_xact_lock(hashtext(p_location || p_date::text || p_time::text));

  select seats into capacity from locations where id = p_location;
  if capacity is null then raise exception 'invalid_slot'; end if;

  select coalesce(sum(guests), 0) into booked
  from reservations
  where location_id = p_location and date = p_date and time = p_time and status = 'confirmed';

  if booked + p_guests > capacity then raise exception 'fully_booked'; end if;

  insert into reservations (user_id, location_id, name, email, phone, guests, date, time, notes)
  values (uid, p_location, p_name, p_email, nullif(p_phone, ''), p_guests, p_date, p_time, nullif(p_notes, ''))
  returning * into result;

  return result;
end;
$$;

create or replace function public.cancel_reservation(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update reservations
  set status = 'cancelled'
  where id = p_id
    and user_id = auth.uid()
    and status = 'confirmed'
    and (date + time) >= (now() at time zone 'Europe/Berlin') + interval '2 hours';

  if not found then raise exception 'too_late'; end if;
end;
$$;

revoke all on function public.create_reservation(text, text, text, integer, text, date, time, text) from public, anon;
revoke all on function public.cancel_reservation(uuid) from public, anon;
grant execute on function public.create_reservation(text, text, text, integer, text, date, time, text) to authenticated;
grant execute on function public.cancel_reservation(uuid) to authenticated;
