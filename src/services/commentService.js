import { supabase } from '../lib/supabase.js'

// "profiles!comments_user_id_fkey" evita el mismo error de "embed
// ambiguo" que en postService.js (ver comentario allí).
const COMMENT_SELECT = `
  id,
  content,
  created_at,
  user_id,
  post_id,
  profiles!comments_user_id_fkey ( username, full_name, avatar_url )
`

export async function getCommentCount(postId) {
  const { count, error } = await supabase
    .from('comments')
    .select('*', { count: 'exact', head: true })
    .eq('post_id', postId)

  if (error) throw error
  return count || 0
}

export async function getCommentsByPost(postId) {
  const { data, error } = await supabase
    .from('comments')
    .select(COMMENT_SELECT)
    .eq('post_id', postId)
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}

export async function createComment({ postId, userId, content }) {
  const { data, error } = await supabase
    .from('comments')
    .insert({ post_id: postId, user_id: userId, content })
    .select(COMMENT_SELECT)
    .single()

  if (error) throw error
  return data
}

export async function deleteComment(commentId) {
  const { data, error } = await supabase.from('comments').delete().eq('id', commentId).select('id')

  if (error) throw error
  if (!data || data.length === 0) {
    throw new Error('No se pudo eliminar el comentario (no tienes permiso o ya no existe).')
  }
}
