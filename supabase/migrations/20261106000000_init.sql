-- ============================================================================
-- Mr.FardinAlgo - Phase 3 initial schema
-- ============================================================================
-- Run this migration in the Supabase SQL editor (or with the Supabase CLI):
--   supabase db push
--
-- Security model:
--   * Row Level Security is enabled on every application table.
--   * No policies are granted to `anon` or `authenticated`, so the public API
--     cannot read or write customer data.
--   * All access happens server-side through the service-role key AFTER the
--     administrator allowlist check. The service role bypasses RLS.
--   * Uploaded files live in a private Storage bucket. No public URL exists.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Enumerated statuses
-- ----------------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'enquiry_status') then
    create type public.enquiry_status as enum (
      'NEW',
      'UNDER REVIEW',
      'REQUIREMENTS DISCUSSION',
      'QUOTATION SENT',
      'APPROVED',
      'IN DEVELOPMENT',
      'TESTING',
      'DELIVERED',
      'CLOSED'
    );
  end if;
end
$$;

-- ----------------------------------------------------------------------------
-- updated_at helper
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- Customers
-- ----------------------------------------------------------------------------
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  whatsapp text not null check (char_length(whatsapp) <= 40),
  country text not null check (char_length(country) <= 100),
  preferred_contact_method text not null default 'email'
    check (preferred_contact_method in ('email', 'whatsapp', 'phone')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint customers_email_unique unique (email)
);

create index if not exists customers_full_name_idx
  on public.customers using btree (lower(full_name));
create index if not exists customers_created_at_idx
  on public.customers using btree (created_at desc);

drop trigger if exists customers_set_updated_at on public.customers;
create trigger customers_set_updated_at
  before update on public.customers
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- Enquiries
-- ----------------------------------------------------------------------------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null check (char_length(reference) between 6 and 40),
  customer_id uuid not null references public.customers (id) on delete restrict,
  project_type text not null check (char_length(project_type) <= 120),
  platform text not null check (platform in ('MT4', 'MT5')),
  instrument text not null check (char_length(instrument) <= 120),
  timeframe text not null check (char_length(timeframe) <= 60),
  strategy_description text not null check (char_length(strategy_description) between 20 and 5000),
  entry_conditions text not null check (char_length(entry_conditions) <= 4000),
  exit_conditions text not null check (char_length(exit_conditions) <= 4000),
  stop_loss text,
  take_profit text,
  risk_management text,
  lot_sizing text,
  trailing_stop text,
  indicators text,
  additional_requirements text,
  budget text not null check (char_length(budget) <= 40),
  expected_timeline text not null check (char_length(expected_timeline) <= 40),
  status public.enquiry_status not null default 'NEW',
  assigned_admin text,
  internal_notes text,
  source_ip_hash text,
  user_agent text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint enquiries_reference_unique unique (reference)
);

create index if not exists enquiries_customer_id_idx
  on public.enquiries using btree (customer_id);
create index if not exists enquiries_status_idx
  on public.enquiries using btree (status);
create index if not exists enquiries_created_at_idx
  on public.enquiries using btree (created_at desc);
create index if not exists enquiries_customer_created_idx
  on public.enquiries using btree (customer_id, created_at desc);

drop trigger if exists enquiries_set_updated_at on public.enquiries;
create trigger enquiries_set_updated_at
  before update on public.enquiries
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- Uploaded project files (metadata only; binaries live in Storage)
-- ----------------------------------------------------------------------------
create table if not exists public.enquiry_files (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries (id) on delete cascade,
  original_filename text not null check (char_length(original_filename) between 1 and 255),
  storage_path text not null check (char_length(storage_path) <= 500),
  mime_type text not null check (char_length(mime_type) <= 120),
  file_size bigint not null check (file_size > 0),
  uploaded_at timestamptz not null default now(),
  constraint enquiry_files_storage_path_unique unique (storage_path)
);

create index if not exists enquiry_files_enquiry_id_idx
  on public.enquiry_files using btree (enquiry_id);

-- ----------------------------------------------------------------------------
-- Enquiry activity history
-- ----------------------------------------------------------------------------
create table if not exists public.enquiry_activity (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries (id) on delete cascade,
  activity_type text not null check (char_length(activity_type) <= 60),
  previous_value text,
  new_value text,
  administrator text,
  created_at timestamptz not null default now()
);

create index if not exists enquiry_activity_enquiry_id_idx
  on public.enquiry_activity using btree (enquiry_id, created_at desc);

-- ----------------------------------------------------------------------------
-- Row Level Security
-- ----------------------------------------------------------------------------
alter table public.customers enable row level security;
alter table public.enquiries enable row level security;
alter table public.enquiry_files enable row level security;
alter table public.enquiry_activity enable row level security;

-- Belt-and-braces: revoke table privileges from public API roles. The service
-- role keeps its own grants and bypasses RLS.
revoke all on public.customers from anon, authenticated;
revoke all on public.enquiries from anon, authenticated;
revoke all on public.enquiry_files from anon, authenticated;
revoke all on public.enquiry_activity from anon, authenticated;

-- Intentionally no policies for anon/authenticated. Only the server-side
-- service role (after the ADMIN_EMAILS allowlist check) can access rows.
grant select, insert, update, delete on public.customers to service_role;
grant select, insert, update, delete on public.enquiries to service_role;
grant select, insert, update, delete on public.enquiry_files to service_role;
grant select, insert, update, delete on public.enquiry_activity to service_role;

-- ----------------------------------------------------------------------------
-- Private Storage bucket for confidential strategy files
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'enquiry-attachments',
  'enquiry-attachments',
  false,
  10485760,
  array['application/pdf', 'image/png', 'image/jpeg', 'text/plain']
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

-- No policies are created on storage.objects for this bucket. Uploads and
-- downloads go through short-lived signed URLs generated server-side with the
-- service role. Public/anonymous reads are therefore impossible.
