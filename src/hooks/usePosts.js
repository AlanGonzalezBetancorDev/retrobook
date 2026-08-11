import { useState, useEffect, useCallback } from 'react'
import * as postService from '../services/postService.js'
import { uploadPostImage } from '../services/storageService.js'
import { useAuth } from './useAuth.js'

export function usePosts() {
  const { user } = useAuth()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadPosts = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await postService.getPosts()
      setPosts(data)
    } catch (err) {
      console.error('[Retrobook] Error al cargar publicaciones:', err.message)
      setError('No se pudieron cargar las publicaciones. Inténtalo de nuevo.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadPosts()
  }, [loadPosts])

  const addPost = useCallback(
    async ({ content, imageFile }) => {
      let imageUrl = null

      if (imageFile) {
        const uploadResult = await uploadPostImage(user.id, imageFile)
        imageUrl = uploadResult.publicUrl
      }

      const newPost = await postService.createPost({
        userId: user.id,
        content,
        imageUrl,
      })

      // Actualiza la interfaz al instante, sin recargar ni volver a pedir
      // todo el feed (sección 12 del spec).
      setPosts((prev) => [newPost, ...prev])
    },
    [user]
  )

  const removePost = useCallback(async (postId) => {
    await postService.deletePost(postId)
    setPosts((prev) => prev.filter((post) => post.id !== postId))
  }, [])

  return { posts, loading, error, addPost, removePost, reloadPosts: loadPosts }
}
