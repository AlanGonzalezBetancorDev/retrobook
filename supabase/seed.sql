-- ==========================================================
-- RETROBOOK — SEED.SQL (OPCIONAL)
-- ==========================================================
-- Este script NO crea usuarios de autenticación. Insertar filas
-- directamente en auth.users mediante SQL puede dejar al usuario en un
-- estado inconsistente (contraseña mal cifrada, email sin confirmar,
-- metadatos ausentes) y no es una operación soportada oficialmente por
-- Supabase. En su lugar, sigue estos pasos:
--
--   1. En el Dashboard de Supabase, ve a Authentication > Users.
--   2. Pulsa "Add user" y crea 2 o 3 usuarios de prueba (email +
--      contraseña). Marca "Auto Confirm User" para no tener que
--      confirmar el correo.
--   3. El trigger on_auth_user_created (schema.sql) creará
--      automáticamente su fila en "profiles", pero con username y
--      full_name en blanco, porque el alta manual desde el panel no
--      envía esos metadatos (solo el registro desde el formulario de la
--      app los envía). Complétalos a mano para cada usuario de prueba:
--
--      update public.profiles
--        set username = 'demo_ana', full_name = 'Ana Demo'
--        where id = 'PEGA_AQUI_EL_UUID_DEL_USUARIO_EN_AUTH_USERS';
--
--   4. Repite el paso 3 para un segundo usuario, por ejemplo con
--      username = 'demo_carlos'.
--   5. Con los usuarios ya creados y con username asignado, ejecuta el
--      resto de este archivo. Usa subconsultas por username en lugar de
--      pegar UUIDs a mano.
-- ==========================================================

insert into public.posts (user_id, content)
select id, 'Hola a todos, esta es mi primera publicación en Retrobook.'
from public.profiles
where username = 'demo_ana';

insert into public.posts (user_id, content)
select id, '¿Alguien más está probando esta pequeña red social retro?'
from public.profiles
where username = 'demo_carlos';

insert into public.comments (post_id, user_id, content)
select p.id, pr.id, '¡Bienvenida, Ana!'
from public.posts p
join public.profiles pr on pr.username = 'demo_carlos'
where p.content = 'Hola a todos, esta es mi primera publicación en Retrobook.';

insert into public.likes (post_id, user_id)
select p.id, pr.id
from public.posts p
join public.profiles pr on pr.username = 'demo_carlos'
where p.content = 'Hola a todos, esta es mi primera publicación en Retrobook.';
