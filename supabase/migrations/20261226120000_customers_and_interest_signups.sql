-- Yodha Club core customer identity + first-drop interest.
-- Future tables (orders, payments, shipments, messages) should reference
-- public.customers(id) instead of storing contact details again.

create extension if not exists pgcrypto;

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  display_name text not null check (char_length(trim(display_name)) between 1 and 80),
  instagram_username text,
  email text,
  whatsapp_number text,
  preferred_contact text not null check (preferred_contact in ('instagram', 'email', 'whatsapp')),
  source text not null default 'website',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint customers_has_contact check (
    instagram_username is not null or email is not null or whatsapp_number is not null
  )
);

create unique index if not exists customers_instagram_username_unique
  on public.customers (lower(instagram_username))
  where instagram_username is not null;

create unique index if not exists customers_email_unique
  on public.customers (lower(email))
  where email is not null;

create unique index if not exists customers_whatsapp_number_unique
  on public.customers (whatsapp_number)
  where whatsapp_number is not null;

create table if not exists public.interest_signups (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  character_id text not null check (character_id in ('krishna', 'drona', 'narada')),
  size text not null check (size in ('S', 'M', 'L', 'XL', 'XXL')),
  source text not null default 'website_join_form',
  status text not null default 'new' check (status in ('new', 'contacted', 'converted', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists interest_signups_customer_id_idx
  on public.interest_signups (customer_id);

create index if not exists interest_signups_status_created_at_idx
  on public.interest_signups (status, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists customers_set_updated_at on public.customers;
create trigger customers_set_updated_at
before update on public.customers
for each row execute function public.set_updated_at();

drop trigger if exists interest_signups_set_updated_at on public.interest_signups;
create trigger interest_signups_set_updated_at
before update on public.interest_signups
for each row execute function public.set_updated_at();

alter table public.customers enable row level security;
alter table public.interest_signups enable row level security;

-- No direct public table access. The website calls the RPC below only.
revoke all on public.customers from anon, authenticated;
revoke all on public.interest_signups from anon, authenticated;

create or replace function public.submit_interest_signup(
  p_display_name text,
  p_contact_type text,
  p_contact_value text,
  p_character_id text,
  p_size text,
  p_source text default 'website_join_form'
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_customer_id uuid;
  v_signup_id uuid;
  v_name text := trim(coalesce(p_display_name, ''));
  v_type text := lower(trim(coalesce(p_contact_type, '')));
  v_value text := trim(coalesce(p_contact_value, ''));
  v_instagram text;
  v_email text;
  v_whatsapp text;
begin
  if char_length(v_name) < 1 or char_length(v_name) > 80 then
    raise exception 'invalid_name';
  end if;

  if v_type not in ('instagram', 'email', 'whatsapp') then
    raise exception 'invalid_contact_type';
  end if;

  if p_character_id not in ('krishna', 'drona', 'narada') then
    raise exception 'invalid_character';
  end if;

  if p_size not in ('S', 'M', 'L', 'XL', 'XXL') then
    raise exception 'invalid_size';
  end if;

  if v_type = 'instagram' then
    v_instagram := lower(regexp_replace(v_value, '^@', ''));
    if v_instagram !~ '^[a-z0-9._]{1,30}$' then
      raise exception 'invalid_instagram';
    end if;
    select id into v_customer_id from public.customers
      where lower(instagram_username) = v_instagram limit 1;
  elsif v_type = 'email' then
    v_email := lower(v_value);
    if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
      raise exception 'invalid_email';
    end if;
    select id into v_customer_id from public.customers
      where lower(email) = v_email limit 1;
  else
    v_whatsapp := regexp_replace(v_value, '[^0-9+]', '', 'g');
    if v_whatsapp !~ '^\+?[0-9]{10,15}$' then
      raise exception 'invalid_whatsapp';
    end if;
    select id into v_customer_id from public.customers
      where whatsapp_number = v_whatsapp limit 1;
  end if;

  if v_customer_id is null then
    insert into public.customers (
      display_name, instagram_username, email, whatsapp_number,
      preferred_contact, source
    ) values (
      v_name, v_instagram, v_email, v_whatsapp, v_type, coalesce(p_source, 'website')
    ) returning id into v_customer_id;
  else
    update public.customers
    set display_name = v_name,
        preferred_contact = v_type,
        instagram_username = coalesce(v_instagram, instagram_username),
        email = coalesce(v_email, email),
        whatsapp_number = coalesce(v_whatsapp, whatsapp_number)
    where id = v_customer_id;
  end if;

  insert into public.interest_signups (customer_id, character_id, size, source)
  values (v_customer_id, p_character_id, p_size, coalesce(p_source, 'website_join_form'))
  returning id into v_signup_id;

  return v_signup_id;
end;
$$;

revoke all on function public.submit_interest_signup(text, text, text, text, text, text) from public;
grant execute on function public.submit_interest_signup(text, text, text, text, text, text) to anon, authenticated;
