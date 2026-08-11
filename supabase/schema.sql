-- ==========================================================
-- RETROBOOK — SCHEMA.SQL
-- ==========================================================
-- Ejecuta este archivo primero, en el SQL Editor de Supabase
-- (Dashboard > SQL Editor > New query > pega el contenido > Run).
-- Después ejecuta policies.sql y luego storage.sql.
--
-- gen_random_uuid() está disponible de forma nativa desde PostgreSQL 13,
-- que es la versión mínima que usa Supabase, así que no hace falta
-- activar ninguna extensión adicional.
-- ==========================================================


-- ==========================================================
-- TABLA: profiles
-- ==========================================================
-- El id coincide con auth.users.id (relación 1 a 1 con el usuario de
-- autenticación). Se crea automáticamente mediante el trigger
-- on_auth_user_created definido más abajo.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique check (
    char_length(username) between 3 and 20
    and username ~ '^[a-zA-Z0-9_]+$'
  ),
  full_name text not null check (char_length(trim(full_name)) > 0),
  avatar_url text,
  bio text check (bio is null or char_length(bio) <= 300),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is 'Perfil público de cada usuario registrado.';


-- ==========================================================
-- TABLA: posts
-- ==========================================================

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  content text not null check (
    char_length(trim(content)) > 0 and char_length(content) <= 1000
  ),
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.posts is 'Publicaciones del feed.';

create index if not exists posts_user_id_idx on public.posts (user_id);
create index if not exists posts_created_at_idx on public.posts (created_at desc);


-- ==========================================================
-- TABLA: comments
-- ==========================================================

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  content text not null check (
    char_length(trim(content)) > 0 and char_length(content) <= 500
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.comments is 'Comentarios de cada publicación.';

create index if not exists comments_post_id_idx on public.comments (post_id);
create index if not exists comments_user_id_idx on public.comments (user_id);


-- ==========================================================
-- TABLA: likes
-- ==========================================================

create table if not exists public.likes (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

comment on table public.likes is '"Me gusta" de cada publicación. La clave primaria compuesta impide duplicados.';

create index if not exists likes_post_id_idx on public.likes (post_id);
create index if not exists likes_user_id_idx on public.likes (user_id);


-- ==========================================================
-- TRIGGER: actualizar updated_at automáticamente
-- ==========================================================

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

drop trigger if exists set_posts_updated_at on public.posts;
create trigger set_posts_updated_at
  before update on public.posts
  for each row execute procedure public.set_updated_at();

drop trigger if exists set_comments_updated_at on public.comments;
create trigger set_comments_updated_at
  before update on public.comments
  for each row execute procedure public.set_updated_at();


-- ==========================================================
-- TRIGGER: crear perfil automáticamente al registrarse
-- ==========================================================
-- Lee full_name y username desde los metadatos enviados por el frontend
-- durante supabase.auth.signUp() (ver src/services/authService.js).
-- SECURITY DEFINER es necesario para que el trigger pueda insertar en
-- "profiles" aunque esa tabla tenga Row Level Security activado
-- (policies.sql), ya que se ejecuta con los privilegios de quien creó
-- la función y no queda sujeto a las políticas de un usuario normal.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username, full_name)
  values (
    new.id,
    new.raw_user_meta_data ->> 'username',
    new.raw_user_meta_data ->> 'full_name'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
