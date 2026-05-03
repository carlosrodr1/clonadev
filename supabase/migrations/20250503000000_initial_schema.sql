-- ============================================================
-- ClonePilot — Schema inicial
-- ============================================================

-- Users (autenticados via Google)
create table if not exists public.users (
  id          uuid primary key default gen_random_uuid(),
  google_id   text unique not null,
  email       text unique not null,
  name        text not null,
  picture     text,
  created_at  timestamptz default now()
);

-- Clone jobs
create table if not exists public.clone_jobs (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references public.users(id) on delete set null,
  url         text not null,
  hostname    text not null,
  name        text not null,
  framework   text not null default 'React + Tailwind',
  depth       text not null default 'Página + assets',
  fidelity    integer not null default 4,
  status      text not null default 'completed',
  progress    integer not null default 100,
  analysis    jsonb not null default '{}',
  pipeline    jsonb not null default '[]',
  created_at  timestamptz default now()
);

-- Exports
create table if not exists public.exports (
  id          uuid primary key default gen_random_uuid(),
  job_id      uuid references public.clone_jobs(id) on delete cascade,
  framework   text not null,
  files       jsonb not null default '[]',
  status      text not null default 'ready',
  created_at  timestamptz default now()
);

-- RLS habilitado (service_role bypassa automaticamente)
alter table public.users enable row level security;
alter table public.clone_jobs enable row level security;
alter table public.exports enable row level security;

-- Índices para performance
create index if not exists clone_jobs_user_id_idx on public.clone_jobs(user_id);
create index if not exists clone_jobs_created_at_idx on public.clone_jobs(created_at desc);
create index if not exists exports_job_id_idx on public.exports(job_id);

-- ============================================================
-- Seed: jobs de demonstração (user_id = null → visíveis sem login)
-- ============================================================
insert into public.clone_jobs (url, hostname, name, framework, depth, fidelity, status, progress, analysis, pipeline)
values
  (
    'https://uxpilot.ai/',
    'uxpilot.ai',
    'uxpilot.ai',
    'React + Tailwind',
    'Página + assets',
    4, 'completed', 100,
    '{"sections":8,"components":26,"assets":14,"estimatedSeconds":42,"visualScore":92}',
    '[{"key":"capture","label":"Captura","status":"done"},{"key":"layout","label":"Layout","status":"done"},{"key":"components","label":"Componentes","status":"done"},{"key":"code","label":"Codigo","status":"done"}]'
  ),
  (
    'https://dashboard.example.com/',
    'dashboard.example.com',
    'dashboard.example.com',
    'Next.js',
    'Página + assets',
    4, 'completed', 100,
    '{"sections":9,"components":30,"assets":18,"estimatedSeconds":48,"visualScore":92}',
    '[{"key":"capture","label":"Captura","status":"done"},{"key":"layout","label":"Layout","status":"done"},{"key":"components","label":"Componentes","status":"done"},{"key":"code","label":"Codigo","status":"done"}]'
  ),
  (
    'https://pricing.example.com/',
    'pricing.example.com',
    'pricing.example.com',
    'HTML/CSS',
    'Página + assets',
    4, 'completed', 100,
    '{"sections":6,"components":22,"assets":10,"estimatedSeconds":36,"visualScore":92}',
    '[{"key":"capture","label":"Captura","status":"done"},{"key":"layout","label":"Layout","status":"done"},{"key":"components","label":"Componentes","status":"done"},{"key":"code","label":"Codigo","status":"done"}]'
  );
