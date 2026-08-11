-- ==========================================================
-- RETROBOOK — STORAGE.SQL
-- ==========================================================
-- Ejecuta este archivo DESPUÉS de policies.sql, en el SQL Editor de
-- Supabase. Crea los buckets "avatars" y "post-images" y sus políticas
-- de acceso.
--
-- DECISIÓN TÉCNICA (documentada, sección 14 del spec pide documentar
-- decisiones de este tipo):
-- Los buckets se crean con public = true, es decir, cualquiera con la
-- URL exacta de un archivo puede verlo sin iniciar sesión. Esto permite
-- usar getPublicUrl() directamente en el frontend sin gestionar URLs
-- firmadas con expiración. La escritura (subir/editar/borrar) SÍ está
-- estrictamente restringida por usuario mediante las políticas de abajo.
-- Si se quisiera cumplir al pie de la letra "solo usuarios autenticados
-- pueden ver las imágenes", la alternativa sería crear los buckets como
-- privados (public = false) y generar URLs firmadas temporales con
-- supabase.storage.from(bucket).createSignedUrl() cada vez que se
-- muestra una imagen, lo que añade complejidad (expiración, refresco)
-- poco habitual en un proyecto de portfolio. Para esta primera versión
-- se prioriza la opción pública + simple.
-- ==========================================================


-- ==========================================================
-- BUCKETS
-- ==========================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'avatars',
  'avatars',
  true,
  2097152, -- 2 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'post-images',
  'post-images',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;


-- ==========================================================
-- POLÍTICAS: avatars
-- ==========================================================
-- Convención de nombres de archivo esperada por el frontend
-- (src/services/storageService.js, Fase 6):
--   avatars/{user_id}/{nombre-unico}.ext
-- El primer segmento de la ruta debe coincidir con auth.uid() para que
-- estas políticas funcionen.

drop policy if exists "Avatares visibles para autenticados" on storage.objects;
create policy "Avatares visibles para autenticados"
  on storage.objects
  for select
  to authenticated
  using (bucket_id = 'avatars');

drop policy if exists "Cada usuario sube su propio avatar" on storage.objects;
create policy "Cada usuario sube su propio avatar"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Cada usuario actualiza su propio avatar" on storage.objects;
create policy "Cada usuario actualiza su propio avatar"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Cada usuario elimina su propio avatar" on storage.objects;
create policy "Cada usuario elimina su propio avatar"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );


-- ==========================================================
-- POLÍTICAS: post-images
-- ==========================================================
-- Misma convención de rutas: post-images/{user_id}/{nombre-unico}.ext

drop policy if exists "Imágenes de publicaciones visibles para autenticados" on storage.objects;
create policy "Imágenes de publicaciones visibles para autenticados"
  on storage.objects
  for select
  to authenticated
  using (bucket_id = 'post-images');

drop policy if exists "Cada usuario sube imágenes para sus propias publicaciones" on storage.objects;
create policy "Cada usuario sube imágenes para sus propias publicaciones"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Cada usuario actualiza sus propias imágenes de publicación" on storage.objects;
create policy "Cada usuario actualiza sus propias imágenes de publicación"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Cada usuario elimina sus propias imágenes de publicación" on storage.objects;
create policy "Cada usuario elimina sus propias imágenes de publicación"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
