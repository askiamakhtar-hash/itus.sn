-- À exécuter une fois dans Supabase > SQL Editor (seulement si vous utilisez l'option Supabase).
create table if not exists public.demandes_devis (
  id bigint generated always as identity primary key,
  cree_le timestamptz not null default now(),
  cle text not null unique,
  nom text not null,
  tel text not null,
  email text,
  type text,
  objet text,
  message text not null
);
-- Aucun accès public : seule la clé secrète côté serveur peut écrire et lire.
alter table public.demandes_devis enable row level security;
revoke all on public.demandes_devis from anon, authenticated;
grant select, insert on public.demandes_devis to service_role;
