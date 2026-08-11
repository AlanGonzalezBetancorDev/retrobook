import { supabase } from '../lib/supabase.js'

const PROFILE_SELECT = 'id, username, full_name, avatar_url, bio, created_at'

// DECISIÓN TÉCNICA (documentada, sección 14 del spec): el nombre de
// usuario queda bloqueado después del registro y no se puede editar desde
// Ajustes. Es la alternativa más segura: evita roturas de enlaces a
// /profile/:username ya compartidos y descarta la necesidad de volver a
// comprobar unicidad en cada edición. Cambiarlo en el futuro sería una
// mejora incremental (añadir una comprobación de unicidad + aviso de que
// los enlaces antiguos dejarán de funcionar).

export async function getProfileById(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select(PROFILE_SELECT)
    .eq('id', userId)
    .single()

  if (error) {
    throw error
  }

  return data
}

// Devuelve null (no lanza error) si el username no existe, para que la
// UI pueda distinguir "usuario no encontrado" de un error real de red/DB.
export async function getProfileByUsername(username) {
  const { data, error } = await supabase
    .from('profiles')
    .select(PROFILE_SELECT)
    .eq('username', username)
    .maybeSingle()

  if (error) {
    throw error
  }

  return data
}

export async function updateProfile(userId, { fullName, bio, avatarUrl }) {
  const updates = {}
  if (fullName !== undefined) updates.full_name = fullName
  if (bio !== undefined) updates.bio = bio
  if (avatarUrl !== undefined) updates.avatar_url = avatarUrl

  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select(PROFILE_SELECT)
    .single()

  if (error) {
    throw error
  }

  return data
}

// Quita los caracteres con significado especial dentro del mini-lenguaje
// de filtros de PostgREST (usados por .or()) para que una búsqueda con
// comas o paréntesis no rompa la consulta.
function sanitizeSearchTerm(term) {
  return term.replace(/[,()]/g, '')
}

export async function searchUsers(query, limit = 8) {
  const trimmed = sanitizeSearchTerm(query.trim())
  if (!trimmed) return []

  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, full_name, avatar_url')
    .or(`full_name.ilike.%${trimmed}%,username.ilike.%${trimmed}%`)
    .limit(limit)

  if (error) {
    throw error
  }

  return data
}

export async function getSuggestedUsers(currentUserId, limit = 5) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, full_name, avatar_url')
    .neq('id', currentUserId)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) {
    throw error
  }

  return data
}
