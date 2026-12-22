-- Create the blog posts table
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  summary text not null default '',
  category text not null default '',
  content text not null default '',
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index for fast public listing of published posts
create index if not exists posts_published_created_at_idx
  on public.posts (published, created_at desc);

-- Keep updated_at current on every update
create or replace function public.set_posts_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_posts_updated_at on public.posts;
create trigger trg_posts_updated_at
  before update on public.posts
  for each row
  execute function public.set_posts_updated_at();

-- Enable Row Level Security
alter table public.posts enable row level security;

-- Drop existing policies if re-running this script
drop policy if exists "Public can read published posts" on public.posts;
drop policy if exists "Admin can read all posts" on public.posts;
drop policy if exists "Admin can insert posts" on public.posts;
drop policy if exists "Admin can update posts" on public.posts;
drop policy if exists "Admin can delete posts" on public.posts;

-- 1. Anyone (anonymous or signed-in) can read published posts only
create policy "Public can read published posts"
  on public.posts
  for select
  using (published = true);

-- 2. Only sumitkumar739382@gmail.com can read drafts (and all posts)
create policy "Admin can read all posts"
  on public.posts
  for select
  to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'sumitkumar739382@gmail.com');

-- 3. Only sumitkumar739382@gmail.com can create posts
create policy "Admin can insert posts"
  on public.posts
  for insert
  to authenticated
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'sumitkumar739382@gmail.com');

-- 4. Only sumitkumar739382@gmail.com can edit posts
create policy "Admin can update posts"
  on public.posts
  for update
  to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'sumitkumar739382@gmail.com')
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'sumitkumar739382@gmail.com');

-- 5. Only sumitkumar739382@gmail.com can delete posts
create policy "Admin can delete posts"
  on public.posts
  for delete
  to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'sumitkumar739382@gmail.com');
