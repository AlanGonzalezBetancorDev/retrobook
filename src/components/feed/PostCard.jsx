import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Avatar from '../ui/Avatar.jsx'
import ConfirmDialog from '../ui/ConfirmDialog.jsx'
import ErrorMessage from '../ui/ErrorMessage.jsx'
import PostActions from './PostActions.jsx'
import CommentList from '../comments/CommentList.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { useLikes } from '../../hooks/useLikes.js'
import * as commentService from '../../services/commentService.js'
import { formatRelativeDate } from '../../utils/formatDate.js'

function PostCard({ post, onDelete }) {
  const { user } = useAuth()
  const isOwner = user?.id === post.user_id

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  const { count: likeCount, liked, toggling, toggleLike, error: likeError, loading: likeLoading } =
    useLikes(post.id)
  const [commentCount, setCommentCount] = useState(0)
  const [commentCountLoading, setCommentCountLoading] = useState(true)
  const [commentsOpen, setCommentsOpen] = useState(false)

  useEffect(() => {
    let isMounted = true
    setCommentCountLoading(true)
    commentService
      .getCommentCount(post.id)
      .then((count) => {
        if (isMounted) setCommentCount(count)
      })
      .catch((err) => {
        console.error('[Retrobook] Error al cargar el número de comentarios:', err.message)
      })
      .finally(() => {
        if (isMounted) setCommentCountLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [post.id])

  const author = post.profiles
  const authorName = author?.full_name || 'Usuario'
  const authorUsername = author?.username

  async function handleConfirmDelete() {
    if (deleting) return // Evita envíos duplicados.
    setDeleting(true)
    setError('')
    try {
      await onDelete(post.id)
      setConfirmOpen(false)
    } catch (err) {
      console.error('[Retrobook] Error al eliminar publicación:', err.message)
      setError('No se pudo eliminar la publicación. Inténtalo de nuevo.')
      setDeleting(false)
    }
  }

  return (
    <article className="rb-card rb-post">
      <header className="rb-post-header">
        <Avatar size={40} src={author?.avatar_url} alt={`Avatar de ${authorName}`} />
        <div>
          <p className="rb-post-author">
            {authorUsername ? (
              <Link to={`/profile/${authorUsername}`}>{authorName}</Link>
            ) : (
              authorName
            )}
          </p>
          <p className="rb-post-date">{formatRelativeDate(post.created_at)}</p>
        </div>

        {isOwner && (
          <button
            type="button"
            className="rb-post-delete"
            onClick={() => setConfirmOpen(true)}
            aria-label="Eliminar publicación"
          >
            Eliminar
          </button>
        )}
      </header>

      <p className="rb-post-content">{post.content}</p>

      {post.image_url && (
        <img className="rb-post-image" src={post.image_url} alt="Imagen de la publicación" />
      )}

      {error && <ErrorMessage message={error} />}
      {likeError && <ErrorMessage message={likeError} />}

      <PostActions
        liked={liked}
        likeCount={likeCount}
        likeLoading={likeLoading}
        commentCount={commentCount}
        commentCountLoading={commentCountLoading}
        onToggleLike={toggleLike}
        toggling={toggling}
        onToggleComments={() => setCommentsOpen((prev) => !prev)}
        commentsOpen={commentsOpen}
      />

      {commentsOpen && <CommentList postId={post.id} onCountChange={setCommentCount} />}

      <ConfirmDialog
        open={confirmOpen}
        title="Eliminar publicación"
        message="¿Seguro que quieres eliminar esta publicación? Esta acción no se puede deshacer."
        confirmLabel={deleting ? 'Eliminando...' : 'Eliminar'}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </article>
  )
}

export default PostCard
