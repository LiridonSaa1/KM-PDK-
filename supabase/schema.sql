-- =====================================================================
-- Kosovare Murseli · skema e Supabase
-- Ekzekutojeni një herë te Supabase › SQL Editor › New query › Run.
--
-- Siguria: RLS është i ndezur në çdo tabelë dhe NUK ka politika publike,
-- prandaj shfletuesi (çelësi anon) s'mund të lexojë apo shkruajë asgjë.
-- Vetëm serveri i faqes, me SUPABASE_SERVICE_ROLE_KEY, ka qasje.
-- =====================================================================

-- Formularët e qytetarëve: raportimet, mesazhet, vullnetarët
create table if not exists public.submissions (
  id          uuid primary key default gen_random_uuid(),
  type        text not null check (type in ('problem', 'contact', 'volunteer', 'security')),
  data        jsonb not null default '{}'::jsonb,   -- fushat e formularit
  photo       text,                                 -- shtegu te bucket-i privat "uploads"
  status      text not null default 'i ri' check (status in ('i ri', 'në shqyrtim', 'zgjidhur', 'refuzuar')),
  note        text not null default '',             -- shënim i ekipit
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists submissions_type_created on public.submissions (type, created_at desc);
alter table public.submissions enable row level security;

-- Përmbajtja që ndryshohet nga paneli admin: gallery, news, cases, knowledge, contact
create table if not exists public.content (
  key         text primary key,
  value       jsonb not null,
  updated_at  timestamptz not null default now()
);
alter table public.content enable row level security;

-- Votat e sondazhit (një votë për vizitor, kufizim sipas rrjetit)
create table if not exists public.poll_votes (
  voter       text primary key,
  option      int not null check (option >= 0),
  ip_hash     text not null,
  created_at  timestamptz not null default now()
);
create index if not exists poll_votes_ip on public.poll_votes (ip_hash);
alter table public.poll_votes enable row level security;

-- Fotot:
--   "media"   publike  – galeria, lajmet, Problemi → Zgjidhja (i ngarkon admini)
--   "uploads" private  – fotot që dërgojnë qytetarët (shihen vetëm te /admin)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('media',   'media',   true,  10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('uploads', 'uploads', false, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Projektet e reja të Supabase nuk u japin leje automatike tabelave.
-- Vetëm serveri (service_role) i përdor; anon/authenticated s'kanë qasje.
grant usage on schema public to service_role;
grant select, insert, update, delete on public.submissions, public.content, public.poll_votes to service_role;

-- Seksioni "Siguria publike" (lloji 'security'). Për bazë që ekziston tashmë:
alter table public.submissions drop constraint if exists submissions_type_check;
alter table public.submissions add constraint submissions_type_check check (type in ('problem', 'contact', 'volunteer', 'security'));
