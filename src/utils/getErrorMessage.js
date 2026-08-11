const GENERIC_FALLBACK = 'Ha ocurrido un error inesperado. Inténtalo de nuevo.'

// Patrones comunes de errores de Supabase/PostgreSQL, para no mostrar
// nunca el texto técnico original (a menudo en inglés) al usuario final.
const KNOWN_PATTERNS = [
  {
    match: /failed to fetch|network/i,
    message: 'No se pudo conectar con el servidor. Comprueba tu conexión a internet.',
  },
  {
    match: /permission denied|row-level security|row level security/i,
    message: 'No tienes permiso para realizar esta acción.',
  },
  { match: /duplicate key/i, message: 'Ese valor ya está en uso.' },
  { match: /value too long/i, message: 'El texto introducido es demasiado largo.' },
  {
    match: /violates check constraint/i,
    message: 'Los datos introducidos no son válidos.',
  },
]

// Si el mensaje del error coincide con un patrón conocido, devuelve su
// traducción en español; si no, devuelve un mensaje genérico en vez del
// texto técnico original (que el usuario no podría entender de todas
// formas). "fallback" permite personalizar ese mensaje genérico según el
// contexto (por ejemplo, "No se pudo publicar" en vez del genérico).
export function getErrorMessage(err, fallback = GENERIC_FALLBACK) {
  const raw = err?.message || ''
  const known = KNOWN_PATTERNS.find((pattern) => pattern.match.test(raw))
  return known ? known.message : fallback
}
