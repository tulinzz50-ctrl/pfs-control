-- Nexora Control initial schema
-- Apply this migration in the Supabase SQL Editor.
-- All business records are scoped to the authenticated owner.

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  business_name text not null,
  contact_name text,
  email text,
  phone text,
  website text,
  instagram text,
  segment text,
  source text,
  status text not null default 'novo'
    check (status in ('novo','contatado','interessado','proposta_enviada','negociacao','ganho','perdido')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  business_name text not null,
  contact_name text,
  email text,
  phone text,
  document text,
  domain text,
  domain_owner_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid references public.clients(id) on delete set null,
  name text not null,
  site_type text not null default 'institucional',
  status text not null default 'aguardando_pagamento'
    check (status in ('aguardando_pagamento','em_producao','revisao','publicado','pausado')),
  sale_price numeric(10,2) not null default 297.00,
  domain text,
  hosting_provider text default 'Hostinger',
  hosting_started_at date,
  hosting_expires_at date,
  domain_expires_at date,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid references public.clients(id) on delete set null,
  project_id uuid references public.projects(id) on delete set null,
  amount numeric(10,2) not null,
  status text not null default 'pendente'
    check (status in ('pendente','pago','estornado','atrasado')),
  payment_method text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.renewals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid references public.clients(id) on delete set null,
  project_id uuid references public.projects(id) on delete set null,
  renewal_type text not null check (renewal_type in ('dominio','hospedagem','ambos')),
  due_date date not null,
  amount numeric(10,2),
  status text not null default 'prevista'
    check (status in ('prevista','cliente_av isado','cobrada','paga','renovada','cancelada')),
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists leads_user_status_idx on public.leads(user_id, status);
create index if not exists clients_user_idx on public.clients(user_id);
create index if not exists projects_user_status_idx on public.projects(user_id, status);
create index if not exists renewals_user_due_idx on public.renewals(user_id, due_date);

alter table public.leads enable row level security;
alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.payments enable row level security;
alter table public.renewals enable row level security;

create policy "Users manage their own leads" on public.leads
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own clients" on public.clients
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own projects" on public.projects
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own payments" on public.payments
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own renewals" on public.renewals
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
