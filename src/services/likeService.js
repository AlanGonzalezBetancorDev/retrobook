import { supabase } from '../lib/supabase.js'

// head: true evita traer las filas completas, solo pide el número total:
// más eficiente que descargar todos los likes para simplemente contarlos.
export async function getLikeCount(postId) {
  const { count, error } = await supabase
    .from('likes')
    .select('*', { count: 'exact', head: true })
    .eq('post_id', postId)

  if (error) throw error
  return count || 0
}

export async function hasUserLiked(postId, userId) {
  const { data, error } = await supabase
    .from('likes')
    .select('post_id')
    .eq('post_id', postId)
    .eq('user_id', userId)
    .maybeSingle()

  if (error) throw error
  return Boolean(data)
}

export async function addLike(postId, userId) {
  const { error } = await supabase.from('likes').insert({ post_id: postId, user_id: userId })
  if (error) throw error
}

export async function removeLike(postId, userId) {
  const { error } = await supabase
    .from('likes')
    .delete()
    .eq('post_id', postId)
    .eq('user_id', userId)

  if (error) throw error
}
