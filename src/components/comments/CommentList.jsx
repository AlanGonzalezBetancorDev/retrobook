import { useState, useEffect, useCallback } from 'react'
import CommentForm from './CommentForm.jsx'
import CommentItem from './CommentItem.jsx'
import LoadingSpinner from '../ui/LoadingSpinner.jsx'
import ErrorMessage from '../ui/ErrorMessage.jsx'
import * as commentService from '../../services/commentService.js'
import { useAuth } from '../../hooks/useAuth.js'

// NOTA: onCountChange debe ser una referencia estable (por ejemplo, el
// setter de useState directamente, como hace PostCard). Si el padre pasara
// una función nueva en cada render, el efecto de abajo se repetiría sin fin.
function CommentList({ postId, onCountChange }) {
  const { user } = useAuth()
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadComments = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await commentService.getCommentsByPost(postId)
      setComments(data)
      onCountChange?.(data.length)
    } catch (err) {
      console.error('[Retrobook] Error al cargar comentarios:', err.message)
      setError('No se pudieron cargar los comentarios. Inténtalo de nuevo.')
    } finally {
      setLoading(false)
    }
  }, [postId, onCountChange])

  useEffect(() => {
    loadComments()
  }, [loadComments])

  async function handleAddComment(content) {
    const newComment = await commentService.createComment({
      postId,
      userId: user.id,
      content,
    })
    setComments((prev) => {
      const next = [...prev, newComment]
      onCountChange?.(next.length)
      return next
    })
  }

  async function handleDeleteComment(commentId) {
    await commentService.deleteComment(commentId)
    setComments((prev) => {
      const next = prev.filter((comment) => comment.id !== commentId)
      onCountChange?.(next.length)
      return next
    })
  }

  return (
    <div className="rb-comments">
      {loading ? (
        <LoadingSpinner label="Cargando comentarios..." />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : comments.length === 0 ? (
        <p className="rb-comments-empty">Todavía no hay comentarios. ¡Sé el primero!</p>
      ) : (
        comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} onDelete={handleDeleteComment} />
        ))
      )}

      <CommentForm onSubmit={handleAddComment} />
    </div>
  )
}

export default CommentList
