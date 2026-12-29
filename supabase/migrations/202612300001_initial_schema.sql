-- TikTok Intelligence initial data model.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null default 'My creator workspace',
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'inactive' check (status in ('inactive','pending','active','expired','cancelled')),
  plan_code text not null default 'weekly-100',
  starts_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  platform_video_id text not null,
  creator_username text not null,
  video_url text not null,
  caption text not null default '',
  created_at timestamptz not null default now(),
  unique(workspace_id, platform_video_id)
);

create table if not exists public.metric_snapshots (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos(id) on delete cascade,
  views_display text,
  likes_display text,
  comments_display text,
  shares_display text,
  views_estimate bigint,
  likes_estimate bigint,
  comments_estimate bigint,
  shares_estimate bigint,
  observed_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.subscriptions enable row level security;
alter table public.videos enable row level security;
alter table public.metric_snapshots enable row level security;

create policy "Users read own profile" on public.profiles for select to authenticated using (id = auth.uid());
create policy "Users update own profile" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "Owners manage workspaces" on public.workspaces for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy "Users read own subscriptions" on public.subscriptions for select to authenticated using (user_id = auth.uid());

create policy "Workspace owners manage videos" on public.videos for all to authenticated
using (exists (select 1 from public.workspaces w where w.id = workspace_id and w.owner_id = auth.uid()))
with check (exists (select 1 from public.workspaces w where w.id = workspace_id and w.owner_id = auth.uid()));

create policy "Workspace owners read snapshots" on public.metric_snapshots for select to authenticated
using (exists (select 1 from public.videos v join public.workspaces w on w.id = v.workspace_id where v.id = video_id and w.owner_id = auth.uid()));

create policy "Workspace owners insert snapshots" on public.metric_snapshots for insert to authenticated
with check (exists (select 1 from public.videos v join public.workspaces w on w.id = v.workspace_id where v.id = video_id and w.owner_id = auth.uid()));
