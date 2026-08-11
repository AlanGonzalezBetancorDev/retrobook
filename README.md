# Retrobook

Una pequeña red social inspirada visualmente en las redes sociales de alrededor de 2010: barra superior azul, diseño de tres columnas, tipografía compacta y estética ligeramente anticuada — sin usar el nombre, logotipo ni recursos de marca de ninguna red social real. Construida como proyecto de portfolio con React y Supabase.

## Capturas de pantalla

![Feed](screenshots/feed.png)
![Perfil](screenshots/perfil.png)
![Login](screenshots/login.png)

## Funcionalidades

- Registro, inicio y cierre de sesión con Supabase Authentication (correo + contraseña).
- Perfil de usuario con nombre completo, nombre de usuario, biografía y avatar.
- Edición del propio perfil (nombre, biografía, avatar) sin recargar la página.
- Publicaciones de texto (hasta 1.000 caracteres) con imagen opcional.
- Feed con las publicaciones más recientes primero.
- "Me gusta" con actualización optimista de la interfaz.
- Comentarios (hasta 500 caracteres), con lista desplegable por publicación.
- Eliminar publicaciones y comentarios propios, con confirmación previa.
- Ver el perfil público de cualquier usuario, con sus publicaciones.
- Búsqueda de usuarios por nombre o nombre de usuario, con debounce propio.
- Usuarios sugeridos en la columna derecha.
- Diseño responsive: tres columnas en escritorio, dos en tablet, una en móvil.
- Row Level Security en las cuatro tablas — nadie puede leer/escribir datos de otro usuario saltándose la interfaz.
- Manejo de estados de carga, vacíos y de error en toda la aplicación; sin `alert()` del navegador.

## Tecnologías utilizadas

- **React** + **Vite** (JavaScript, sin TypeScript).
- **React Router DOM** para el enrutado.
- **CSS tradicional** (sin Tailwind ni Bootstrap), organizado por archivo/sección.
- **Supabase**: Authentication, base de datos PostgreSQL y Storage.
- **Vercel** para el despliegue del frontend.

## Arquitectura

```
React + Vite
    ↓
Cliente oficial de Supabase (src/lib/supabase.js)
    ↓
Supabase Auth + PostgreSQL + Storage
```

No hay backend propio: toda la lógica de datos vive en Supabase (base de datos + políticas RLS) y el frontend accede directamente a través del cliente oficial. El código está organizado en capas:

- **`services/`** — toda la comunicación con Supabase (la única capa que importa `supabase.js` directamente).
- **`hooks/`** — estado y lógica reutilizable de React, construida sobre los servicios.
- **`contexts/`** — estado global (sesión y perfil del usuario actual).
- **`components/`** — piezas de interfaz, agrupadas por dominio (`auth`, `feed`, `comments`, `profile`, `layout`, `ui`).
- **`pages/`** — una por ruta, componen los hooks y componentes anteriores.

## Requisitos previos

- [Node.js](https://nodejs.org) 18 o superior (incluye npm).
- Una cuenta gratuita en [Supabase](https://supabase.com).
- Una cuenta en [GitHub](https://github.com) (para subir el código y desplegar).
- Una cuenta gratuita en [Vercel](https://vercel.com) (para el despliegue).

## Instalación

```bash
git clone <url-de-tu-repositorio>
cd retrobook
npm install
```

(Si partes del `.zip` en vez de clonar un repositorio, simplemente descomprímelo y entra en la carpeta `retrobook` antes de ejecutar `npm install`.)

## Configuración de Supabase

1. Entra en [supabase.com](https://supabase.com) y crea un proyecto nuevo (gratuito).
2. Ve a **Settings → API** y copia la **Project URL** y la clave **anon public**. Las necesitarás en la sección de variables de entorno más abajo.

## Creación de tablas

1. En el panel de Supabase, ve a **SQL Editor → New query**.
2. Pega el contenido completo de [`supabase/schema.sql`](./supabase/schema.sql) y pulsa **Run**.

Esto crea las tablas `profiles`, `posts`, `comments` y `likes`, con sus relaciones, restricciones, índices y triggers — incluido el trigger que crea automáticamente el perfil de cada usuario al registrarse.

## Ejecución de políticas RLS

En una nueva consulta del SQL Editor, pega y ejecuta [`supabase/policies.sql`](./supabase/policies.sql). Activa Row Level Security en las cuatro tablas y define quién puede leer, crear, editar y eliminar cada fila. **Este paso es obligatorio**: sin él, las tablas quedan protegidas por defecto y ninguna consulta funcionará.

## Configuración de Storage

En una nueva consulta, pega y ejecuta [`supabase/storage.sql`](./supabase/storage.sql). Crea los buckets `avatars` y `post-images`, con límites de tamaño y tipo de archivo, y políticas que solo permiten a cada usuario subir/editar/borrar sus propios archivos.

Opcionalmente, [`supabase/seed.sql`](./supabase/seed.sql) contiene datos de demostración — trae sus propias instrucciones para crear antes usuarios de prueba desde el panel de Authentication.

## Variables de entorno

Copia `.env.example` como `.env` en la raíz del proyecto:

```
VITE_SUPABASE_URL=tu_project_url
VITE_SUPABASE_ANON_KEY=tu_anon_key
```

Usa los valores que copiaste en el paso de "Configuración de Supabase". La app detecta si faltan estas variables y muestra una pantalla de error explicativa en vez de fallar en silencio. **Nunca subas `.env` a GitHub** — ya está excluido en `.gitignore`.

## Ejecución local

```bash
npm run dev
```

Abre la URL que indique la terminal (normalmente `http://localhost:5173`).

## Comandos npm

| Comando           | Qué hace                                                                               |
| ----------------- | -------------------------------------------------------------------------------------- |
| `npm install`     | Instala las dependencias del proyecto.                                                 |
| `npm run dev`     | Arranca el servidor de desarrollo con recarga en caliente.                             |
| `npm run build`   | Genera la versión de producción en `dist/`.                                            |
| `npm run preview` | Sirve localmente el resultado de `npm run build`, para comprobarlo antes de desplegar. |

## Cómo subirlo a GitHub

```bash
git init
git add .
git commit -m "Primer commit: Retrobook"
```

Luego, en GitHub, crea un repositorio nuevo vacío (sin README ni .gitignore, para no generar conflictos) y sigue las instrucciones que te muestra para un repositorio existente:

```bash
git remote add origin https://github.com/tu-usuario/retrobook.git
git branch -M main
git push -u origin main
```

## Cómo desplegarlo en Vercel

1. En [vercel.com](https://vercel.com), pulsa **Add New → Project** y conecta tu cuenta de GitHub si aún no lo has hecho.
2. Selecciona el repositorio `retrobook`.
3. Vercel detecta automáticamente el framework **Vite**; no hace falta cambiar los comandos de build (`npm run build`) ni el directorio de salida (`dist`).
4. Añade las variables de entorno (ver siguiente sección) antes de desplegar.
5. Pulsa **Deploy**. Al terminar, Vercel te da una URL pública (algo como `retrobook-tuusuario.vercel.app`).

El archivo `vercel.json` incluido ya configura las reglas necesarias para que las rutas internas de React Router (por ejemplo `/profile/alguien`) no den error 404 al recargar la página directamente sobre ellas.

**Último paso obligatorio**: en el panel de Supabase, ve a **Authentication → URL Configuration** y añade la URL de Vercel a la lista de **Redirect URLs** / **Site URL** permitidas. Sin esto, el login puede fallar en producción aunque funcione en local.

## Cómo configurar variables de entorno en Vercel

1. En el proyecto de Vercel, ve a **Settings → Environment Variables**.
2. Añade `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con los mismos valores que en tu `.env` local.
3. Aplícalas a los tres entornos (**Production**, **Preview**, **Development**) si quieres que las vistas previas de cada rama también funcionen.
4. Si el proyecto ya estaba desplegado, ve a **Deployments** y vuelve a desplegar (**Redeploy**) para que tome las nuevas variables — Vercel no las aplica a despliegues ya existentes de forma retroactiva.

## Estructura de carpetas

```
retrobook/
├── public/
│   └── default-avatar.svg
├── src/
│   ├── components/
│   │   ├── auth/         (AuthForm, ProtectedRoute, PublicOnlyRoute)
│   │   ├── comments/      (CommentForm, CommentItem, CommentList)
│   │   ├── feed/          (CreatePost, PostCard, PostActions, LikeButton)
│   │   ├── layout/        (Navbar, SearchBar, LeftSidebar, RightSidebar, MainLayout)
│   │   ├── profile/       (ProfileHeader, EditProfileForm, UserCard)
│   │   └── ui/            (Avatar, ConfirmDialog, EmptyState, ErrorMessage, LoadingSpinner, EnvError)
│   ├── contexts/
│   │   └── AuthContext.jsx
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useLikes.js
│   │   ├── usePosts.js
│   │   └── useProfile.js
│   ├── lib/
│   │   └── supabase.js
│   ├── pages/
│   │   ├── FeedPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── SettingsPage.jsx
│   ├── services/
│   │   ├── authService.js
│   │   ├── commentService.js
│   │   ├── likeService.js
│   │   ├── postService.js
│   │   ├── profileService.js
│   │   └── storageService.js
│   ├── styles/
│   │   ├── auth.css
│   │   ├── feed.css
│   │   ├── global.css
│   │   ├── layout.css
│   │   ├── profile.css
│   │   └── responsive.css
│   ├── utils/
│   │   ├── formatDate.js
│   │   ├── getErrorMessage.js
│   │   └── validateForm.js
│   ├── App.jsx
│   └── main.jsx
├── supabase/
│   ├── policies.sql
│   ├── schema.sql
│   ├── seed.sql
│   └── storage.sql
├── .env.example
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── vercel.json
└── vite.config.js
```

## Decisiones técnicas

- **Nombre de usuario inmutable**: no se puede cambiar tras el registro (el campo aparece bloqueado en Ajustes). Es la alternativa más segura para una v1: evita romper enlaces a `/profile/:username` ya compartidos.
- **Buckets de Storage públicos**: `avatars` y `post-images` son legibles por cualquiera con la URL exacta del archivo (aunque solo el dueño puede subir/editar/borrar). La alternativa —buckets privados con URLs firmadas y caducidad— añadiría complejidad de refresco poco habitual en un proyecto de portfolio.
- **Contadores de "Me gusta" y comentarios por publicación**: cada tarjeta del feed hace sus propias consultas pequeñas en vez de traerlo todo agregado en una sola petición inicial. Es un patrón N+1 consultas, razonable para un feed de portfolio; sería el primer punto a optimizar si el proyecto creciera mucho.
- **Feed global, no solo de amigos**: al no existir sistema de amistad en esta versión (ver "Funcionalidades futuras"), el feed muestra las publicaciones de todos los usuarios registrados.
- **Sin limpieza automática de imágenes huérfanas**: si se borra una publicación con imagen, el archivo permanece en Storage. Limpiarlo de forma fiable requeriría parsear la URL pública para recuperar la ruta exacta; queda documentado como mejora futura en vez de arriesgar una implementación sin poder probarla contra un proyecto real.
- **Avatar por defecto como SVG**: en vez de un `.png`, para que se vea nítido a cualquier tamaño y pese casi nada.

## Seguridad

- Row Level Security activado en `profiles`, `posts`, `comments` y `likes` — cada política se documenta con su propósito dentro de `supabase/policies.sql`.
- Políticas de Storage que restringen la subida/edición/borrado de archivos a su propio dueño, aplicadas por convención de ruta (`{bucket}/{user_id}/...`).
- Solo se usa la clave **anon/public** de Supabase en el frontend; la clave `service_role` nunca se expone.
- `.env` excluido de Git mediante `.gitignore`.
- Validación tanto en frontend (mensajes inmediatos en español) como en la base de datos (restricciones `CHECK`, claves foráneas, `UNIQUE`) — la del frontend es una ayuda a la experiencia de usuario, la de la base de datos es la que realmente garantiza la integridad de los datos.
- Todo el contenido de usuario se renderiza como texto plano de React (nunca `dangerouslySetInnerHTML`), lo que previene inyección de HTML/scripts.
- Tipos y tamaño de archivo validados antes de subir (frontend) y de nuevo a nivel de bucket (`allowed_mime_types`, `file_size_limit` en `storage.sql`).
- Ningún token, contraseña ni dato sensible se registra en consola.

## Funcionalidades futuras

Deliberadamente fuera del alcance de esta primera versión:

- **Sistema de amistad**: no es muy complejo de añadir — una tabla `friendships` (`requester_id`, `addressee_id`, `status`), políticas RLS para que cada usuario solo gestione sus propias solicitudes, y botones de solicitar/aceptar/rechazar en los perfiles. La decisión de diseño más importante sería si el feed pasa a mostrar solo publicaciones de amigos (como una red social real) o se mantiene global.
- Chat privado.
- Videollamadas.
- Notificaciones push.
- Historias.
- Marketplace.
- Grupos.
- Recuperación avanzada de contraseña (más allá del flujo estándar de Supabase Auth).
- Panel de administración.
- Edición de publicaciones y comentarios ya creados (actualmente solo se pueden crear y eliminar).
- Limpieza automática de imágenes huérfanas en Storage al eliminar una publicación.

## Autor

Alan Gonzalez-Betancor Farias — proyecto de portfolio.

## Licencia

Este proyecto está bajo licencia MIT — consulta el archivo [`LICENSE`](./LICENSE) para más detalles.
