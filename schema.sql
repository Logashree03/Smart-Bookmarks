-- Create a table for public profiles, but user info is managed by Supabase Auth
-- We only need bookmarks table for this MVP

create table public.bookmarks (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  url text not null,
  user_id uuid references auth.users not null
);

-- Enable Row Level Security (RLS)
alter table public.bookmarks enable row level security;

-- Create Policy: Users can see their own bookmarks
create policy "Users can view their own bookmarks" 
on public.bookmarks for select 
using (auth.uid() = user_id);

-- Create Policy: Users can insert their own bookmarks
create policy "Users can create their own bookmarks" 
on public.bookmarks for insert 
with check (auth.uid() = user_id);

-- Create Policy: Users can update their own bookmarks
create policy "Users can update their own bookmarks" 
on public.bookmarks for update
using (auth.uid() = user_id);

-- Create Policy: Users can delete their own bookmarks
create policy "Users can delete their own bookmarks" 
on public.bookmarks for delete 
using (auth.uid() = user_id);

-- Create Realtime publication 
-- (You must enable this in Supabase Dashboard -> Replication -> Source -> supabase_realtime)
-- Default publication usually covers all tables, but verify.
alter publication supabase_realtime add table public.bookmarks;
