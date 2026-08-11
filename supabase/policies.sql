-- ==========================================================
-- RETROBOOK — POLICIES.SQL
-- ==========================================================
-- Ejecuta este archivo DESPUÉS de schema.sql, en el SQL Editor de
-- Supabase. Activa Row Level Security en las 4 tablas y define quién
-- puede leer, crear, modificar y eliminar cada fila.
--
-- Regla general aplicada en todo el archivo: nunca se usa la clave
-- service_role en el frontend, así que todo el acceso desde la app pasa
-- por estas políticas usando el rol "authenticated".
-- ==========================================================


-- ==========================================================
-- PROFILES
-- ==========================================================

alter table public.profiles enable row level security;

drop policy if exists "Perfiles visibles para autenticados" on public.profiles;
create policy "Perfiles visibles para autenticados"
  on public.profiles
  for select
  to authenticated
  using (true);

drop policy if exists "Cada usuario edita su propio perfil" on public.profiles;
create policy "Cada usuario edita su propio perfil"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- No se define ninguna política de INSERT ni DELETE para "profiles":
-- la única forma de crear un perfil es el trigger on_auth_user_created
-- (schema.sql), que usa SECURITY DEFINER y por tanto no depende de estas
-- políticas. Esto impide que cualquier usuario cree o borre perfiles
-- directamente desde el cliente.


-- ==========================================================
-- POSTS
-- ==========================================================

alter table public.posts enable row level security;

drop policy if exists "Publicaciones visibles para autenticados" on public.posts;
create policy "Publicaciones visibles para autenticados"
  on public.posts
  for select
  to authenticated
  using (true);

drop policy if exists "Solo se puede publicar en nombre propio" on public.posts;
create policy "Solo se puede publicar en nombre propio"
  on public.posts
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Cada usuario edita sus propias publicaciones" on public.posts;
create policy "Cada usuario edita sus propias publicaciones"
  on public.posts
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Cada usuario elimina sus propias publicaciones" on public.posts;
create policy "Cada usuario elimina sus propias publicaciones"
  on public.posts
  for delete
  to authenticated
  using (auth.uid() = user_id);


-- ==========================================================
-- COMMENTS
-- ==========================================================

alter table public.comments enable row level security;

drop policy if exists "Comentarios visibles para autenticados" on public.comments;
create policy "Comentarios visibles para autenticados"
  on public.comments
  for select
  to authenticated
  using (true);

drop policy if exists "Solo se puede comentar en nombre propio" on public.comments;
create policy "Solo se puede comentar en nombre propio"
  on public.comments
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Cada usuario edita sus propios comentarios" on public.comments;
create policy "Cada usuario edita sus propios comentarios"
  on public.comments
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Cada usuario elimina sus propios comentarios" on public.comments;
create policy "Cada usuario elimina sus propios comentarios"
  on public.comments
  for delete
  to authenticated
  using (auth.uid() = user_id);


-- ==========================================================
-- LIKES
-- ==========================================================

alter table public.likes enable row level security;

drop policy if exists "Likes visibles para autenticados" on public.likes;
create policy "Likes visibles para autenticados"
  on public.likes
  for select
  to authenticated
  using (true);

drop policy if exists "Nadie da like en nombre de otro usuario" on public.likes;
create policy "Nadie da like en nombre de otro usuario"
  on public.likes
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Cada usuario retira solo sus propios likes" on public.likes;
create policy "Cada usuario retira solo sus propios likes"
  on public.likes
  for delete
  to authenticated
  using (auth.uid() = user_id);
