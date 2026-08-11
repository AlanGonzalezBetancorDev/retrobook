import { supabase } from '../lib/supabase.js'

// Traduce los mensajes de error más comunes de Supabase Auth a español,
// para no mostrar mensajes en inglés al usuario final.
function translateAuthError(message) {
  if (!message) return 'Ha ocurrido un error inesperado.'

  const lower = message.toLowerCase()

  if (lower.includes('invalid login credentials')) {
    return 'Correo electrónico o contraseña incorrectos.'
  }
  if (lower.includes('user already registered') || lower.includes('already registered')) {
    return 'Ya existe una cuenta con este correo electrónico.'
  }
  if (lower.includes('duplicate key') && lower.includes('username')) {
    return 'Ese nombre de usuario ya está en uso. Elige otro.'
  }
  if (lower.includes('password should be at least')) {
    return 'La contraseña debe tener al menos 8 caracteres.'
  }
  if (lower.includes('email not confirmed')) {
    return 'Debes confirmar tu correo electrónico antes de iniciar sesión.'
  }
  if (lower.includes('failed to fetch') || lower.includes('network')) {
    return 'No se pudo conectar con el servidor. Comprueba tu conexión a internet.'
  }

  return message
}

export async function signUp({ fullName, username, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // Estos metadatos los lee el trigger de PostgreSQL (Fase 3) para crear
      // automáticamente la fila correspondiente en la tabla "profiles".
      data: {
        full_name: fullName,
        username,
      },
    },
  })

  if (error) {
    return { data: null, error: translateAuthError(error.message) }
  }

  return { data, error: null }
}

export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    return { data: null, error: translateAuthError(error.message) }
  }

  return { data, error: null }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()

  if (error) {
    return { error: translateAuthError(error.message) }
  }

  return { error: null }
}
