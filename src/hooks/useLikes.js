import { useState, useEffect, useCallback } from 'react'
import * as likeService from '../services/likeService.js'
import { useAuth } from './useAuth.js'

export function useLikes(postId) {
  const { user } = useAuth()
  const [count, setCount] = useState(0)
  const [liked, setLiked] = useState(false)
  const [loading, setLoading] = useState(true)
  const [toggling, setToggling] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadLikeState() {
      setLoading(true)
      try {
        const [totalCount, ownLike] = await Promise.all([
          likeService.getLikeCount(postId),
          likeService.hasUserLiked(postId, user.id),
        ])
        if (isMounted) {
          setCount(totalCount)
          setLiked(ownLike)
        }
      } catch (err) {
        console.error('[Retrobook] Error al cargar los likes:', err.message)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadLikeState()

    return () => {
      isMounted = false
    }
  }, [postId, user.id])

  const toggleLike = useCallback(async () => {
    if (toggling) return // Evita doble clic mientras se procesa.
    setToggling(true)
    setError('')

    // Actualización optimista: cambia la interfaz al instante y la
    // revierte si la petición al servidor falla.
    const wasLiked = liked
    setLiked(!wasLiked)
    setCount((prev) => (wasLiked ? prev - 1 : prev + 1))

    try {
      if (wasLiked) {
        await likeService.removeLike(postId, user.id)
      } else {
        await likeService.addLike(postId, user.id)
      }
    } catch (err) {
      console.error('[Retrobook] Error al actualizar el like:', err.message)
      setLiked(wasLiked)
      setCount((prev) => (wasLiked ? prev + 1 : prev - 1))
      setError('No se pudo actualizar el "Me gusta". Inténtalo de nuevo.')
    } finally {
      setToggling(false)
    }
  }, [liked, postId, toggling, user.id])

  return { count, liked, loading, toggling, toggleLike, error }
}
