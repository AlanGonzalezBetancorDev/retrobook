import { supabase } from '../lib/supabase.js'

// Selecciona el post junto con el perfil del autor (avatar, nombre
// completo, username), necesario para pintar cada tarjeta del feed.
// "profiles!posts_user_id_fkey" especifica exactamente qué relación usar:
// sin este detalle, si Supabase encuentra más de un camino posible entre
// posts y profiles, PostgREST responde con un error de "embed ambiguo"
// en vez de adivinar cuál quisimos decir.
const POST_SELECT = `
  id,
  content,
  image_url,
  created_at,
  user_id,
  profiles!posts_user_id_fkey ( username, full_name, avatar_url )
`

export async function getPosts() {
  const { data, error } = await supabase
    .from('posts')
    .select(POST_SELECT)
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data
}

export async function getPostsByUserId(userId) {
  const { data, error } = await supabase
    .from('posts')
    .select(POST_SELECT)
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data
}

export async function createPost({ userId, content, imageUrl }) {
  const { data, error } = await supabase
    .from('posts')
    .insert({ user_id: userId, content, image_url: imageUrl || null })
    .select(POST_SELECT)
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function deletePost(postId) {
  // .select('id') tras el delete permite comprobar si realmente se borró
  // una fila: si Row Level Security bloquea el borrado (no es el dueño),
  // Supabase no lanza un error, simplemente no borra nada.
  const { data, error } = await supabase.from('posts').delete().eq('id', postId).select('id')

  if (error) {
    throw error
  }

  if (!data || data.length === 0) {
    throw new Error('No se pudo eliminar la publicación (no tienes permiso o ya no existe).')
  }
}
