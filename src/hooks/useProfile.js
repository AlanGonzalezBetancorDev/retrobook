import { useState, useEffect, useCallback } from 'react'
import * as profileService from '../services/profileService.js'
import * as postService from '../services/postService.js'

export function useProfile(username) {
  const [profile, setProfile] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notFound, setNotFound] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    setNotFound(false)
    try {
      const profileData = await profileService.getProfileByUsername(username)
      if (!profileData) {
        setNotFound(true)
        setProfile(null)
        setPosts([])
        return
      }
      setProfile(profileData)
      const postsData = await postService.getPostsByUserId(profileData.id)
      setPosts(postsData)
    } catch (err) {
      console.error('[Retrobook] Error al cargar el perfil:', err.message)
      setError('No se pudo cargar el perfil. Inténtalo de nuevo.')
    } finally {
      setLoading(false)
    }
  }, [username])

  useEffect(() => {
    load()
  }, [load])

  const removePost = useCallback(async (postId) => {
    await postService.deletePost(postId)
    setPosts((prev) => prev.filter((post) => post.id !== postId))
  }, [])

  return { profile, posts, loading, error, notFound, reload: load, removePost }
}
