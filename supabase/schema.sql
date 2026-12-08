-- Takhleeq Studio cloud workspace schema
-- Run in the Supabase SQL Editor for a new project.
create table if not exists public.workspace_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{"projects":[]}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint workspace_data_object check (jsonb_typeof(data) = 'object')
);
alter table public.workspace_data enable row level security;
revoke all on table public.workspace_data from anon;
grant select, insert, update, delete on table public.workspace_data to authenticated;
drop policy if exists "Users can read own workspace" on public.workspace_data;
create policy "Users can read own workspace" on public.workspace_data for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users can create own workspace" on public.workspace_data;
create policy "Users can create own workspace" on public.workspace_data for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Users can update own workspace" on public.workspace_data;
create policy "Users can update own workspace" on public.workspace_data for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users can delete own workspace" on public.workspace_data;
create policy "Users can delete own workspace" on public.workspace_data for delete to authenticated using ((select auth.uid()) = user_id);

-- Daily AI usage counter. Default free allowance: 20 requests per UTC day.
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  usage_day date not null default (timezone('utc', now()))::date,
  request_count integer not null default 0 check (request_count >= 0),
  primary key (user_id, usage_day)
);
alter table public.ai_usage enable row level security;
revoke all on table public.ai_usage from anon, authenticated;

create or replace function public.consume_ai_quota()
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  new_count integer;
begin
  if current_user_id is null then return false; end if;
  insert into public.ai_usage(user_id, usage_day, request_count)
  values (current_user_id, (timezone('utc', now()))::date, 1)
  on conflict (user_id, usage_day)
  do update set request_count = public.ai_usage.request_count + 1
  returning request_count into new_count;
  return new_count <= 20;
end;
$$;
revoke all on function public.consume_ai_quota() from public, anon;
grant execute on function public.consume_ai_quota() to authenticated;

-- Private evidence bucket. Upload objects under <auth.uid()>/<filename>.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('takhleeq-evidence', 'takhleeq-evidence', false, 5242880,
  array['application/pdf','image/png','image/jpeg','image/webp','text/plain','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update set public = false, file_size_limit = 5242880;

drop policy if exists "Users read own evidence" on storage.objects;
create policy "Users read own evidence" on storage.objects for select to authenticated
using (bucket_id = 'takhleeq-evidence' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "Users upload own evidence" on storage.objects;
create policy "Users upload own evidence" on storage.objects for insert to authenticated
with check (bucket_id = 'takhleeq-evidence' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "Users update own evidence" on storage.objects;
create policy "Users update own evidence" on storage.objects for update to authenticated
using (bucket_id = 'takhleeq-evidence' and (storage.foldername(name))[1] = (select auth.uid())::text)
with check (bucket_id = 'takhleeq-evidence' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "Users delete own evidence" on storage.objects;
create policy "Users delete own evidence" on storage.objects for delete to authenticated
using (bucket_id = 'takhleeq-evidence' and (storage.foldername(name))[1] = (select auth.uid())::text);
