-- TAIF Ai database schema. Run once in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.conversations (
 id uuid primary key,
 user_id uuid not null references auth.users(id) on delete cascade,
 title text not null default 'محادثة جديدة',
 pinned boolean not null default false,
 archived boolean not null default false,
 updated_at timestamptz not null default now(),
 created_at timestamptz not null default now()
);
create table if not exists public.messages (
 id uuid primary key,
 conversation_id uuid not null references public.conversations(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 role text not null check (role in ('user','assistant')),
 content text not null,
 created_at timestamptz not null default now()
);
create index if not exists messages_conversation_created_idx on public.messages(conversation_id,created_at);
create table if not exists public.memories (
 id uuid primary key,
 user_id uuid not null references auth.users(id) on delete cascade,
 content text not null check (char_length(content)<=4000),
 created_at timestamptz not null default now()
);
create table if not exists public.user_settings (
 user_id uuid primary key references auth.users(id) on delete cascade,
 settings jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now()
);
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.memories enable row level security;
alter table public.user_settings enable row level security;
drop policy if exists "own conversations" on public.conversations;
create policy "own conversations" on public.conversations for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
drop policy if exists "own messages" on public.messages;
create policy "own messages" on public.messages for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
drop policy if exists "own memories" on public.memories;
create policy "own memories" on public.memories for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
drop policy if exists "own settings" on public.user_settings;
create policy "own settings" on public.user_settings for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
