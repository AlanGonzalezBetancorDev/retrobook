import { useState } from 'react'
import { Link } from 'react-router-dom'
import Avatar from '../ui/Avatar.jsx'
import ConfirmDialog from '../ui/ConfirmDialog.jsx'
import ErrorMessage from '../ui/ErrorMessage.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { formatRelativeDate } from '../../utils/formatDate.js'

function CommentItem({ comment, onDelete }) {
  const { user } = useAuth()
  const isOwner = user?.id === comment.user_id
  const author = comment.profiles
  const authorName = author?.full_name || 'Usuario'

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  async function handleConfirmDelete() {
    if (deleting) return // Evita envíos duplicados.
    setDeleting(true)
    setError('')
    try {
      await onDelete(comment.id)
      setConfirmOpen(false)
    } catch (err) {
      console.error('[Retrobook] Error al eliminar comentario:', err.message)
      setError('No se pudo eliminar el comentario. Inténtalo de nuevo.')
      setDeleting(false)
    }
  }

  return (
    <div className="rb-comment">
      <Avatar size={28} src={author?.avatar_url} alt={`Avatar de ${authorName}`} />
      <div className="rb-comment-body">
        <p className="rb-comment-text">
          <span className="rb-comment-author">
            {author?.username ? (
              <Link to={`/profile/${author.username}`}>{authorName}</Link>
            ) : (
              authorName
            )}
          </span>
          {comment.content}
        </p>
        <div className="rb-comment-meta">
          <span className="rb-comment-date">{formatRelativeDate(comment.created_at)}</span>
          {isOwner && (
            <button
              type="button"
              className="rb-comment-delete"
              onClick={() => setConfirmOpen(true)}
            >
              Eliminar
            </button>
          )}
        </div>
        {error && <ErrorMessage message={error} />}
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Eliminar comentario"
        message="¿Seguro que quieres eliminar este comentario? Esta acción no se puede deshacer."
        confirmLabel={deleting ? 'Eliminando...' : 'Eliminar'}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}

export default CommentItem
