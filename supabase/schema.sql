-- Reference schema for optional private Email OTP allowlist and cloud workbook sync.
-- Run this migration in your Supabase project, then insert authorized emails into public.allowed_emails.

create table if not exists public.allowed_emails (
  email text primary key check (email = lower(trim(email))),
  created_at timestamptz not null default now()
);

alter table public.allowed_emails enable row level security;
revoke all on table public.allowed_emails from anon, authenticated;
grant select on table public.allowed_emails to authenticated;

create policy "Users can check own allowlist membership"
  on public.allowed_emails
  for select
  to authenticated
  using (lower(email) = lower((select auth.jwt()) ->> 'email'));

create table if not exists public.user_workbook_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '[]'::jsonb,
  mistakes jsonb not null default '[]'::jsonb,
  packs jsonb not null default '[]'::jsonb,
  settings jsonb not null default '{"theme":"light","examMode":false}'::jsonb,
  exams jsonb not null default '[]'::jsonb,
  lexical jsonb not null default '{"masteredVerbIds":[],"masteredVocabIds":[],"reviewVocabIds":[],"updatedAt":""}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_workbook_state enable row level security;
revoke all on table public.user_workbook_state from anon;
grant select, insert, update on table public.user_workbook_state to authenticated;

create policy "Allowed users can select own workbook state"
  on public.user_workbook_state
  for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.allowed_emails ae
      where ae.email = lower((select auth.jwt()) ->> 'email')
    )
  );

create policy "Allowed users can insert own workbook state"
  on public.user_workbook_state
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.allowed_emails ae
      where ae.email = lower((select auth.jwt()) ->> 'email')
    )
  );

create policy "Allowed users can update own workbook state"
  on public.user_workbook_state
  for update
  to authenticated
  using (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.allowed_emails ae
      where ae.email = lower((select auth.jwt()) ->> 'email')
    )
  )
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.allowed_emails ae
      where ae.email = lower((select auth.jwt()) ->> 'email')
    )
  );

-- Enforce allowlist directly on auth.users so direct sign-up or OTP API calls
-- bypassing the Edge Function are rejected at the database level.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to supabase_auth_admin;

create or replace function private.enforce_allowed_emails_on_auth_users()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from public.allowed_emails ae
    where ae.email = lower(trim(coalesce(new.email, '')))
  ) then
    raise exception 'Sign-up rejected: email address is not on the allowlist.';
  end if;
  return new;
end;
$$;

revoke all on function private.enforce_allowed_emails_on_auth_users() from public, anon, authenticated;
grant execute on function private.enforce_allowed_emails_on_auth_users() to supabase_auth_admin;

create or replace trigger trg_enforce_allowed_emails_on_auth_users
  before insert on auth.users
  for each row
  execute function private.enforce_allowed_emails_on_auth_users();
