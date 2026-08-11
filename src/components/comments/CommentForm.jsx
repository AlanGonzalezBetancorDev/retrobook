import { useState } from 'react'
import ErrorMessage from '../ui/ErrorMessage.jsx'
import { getErrorMessage } from '../../utils/getErrorMessage.js'

const MAX_CHARS = 500

function CommentForm({ onSubmit }) {
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return // Evita envíos duplicados.
    if (!content.trim()) return

    setSubmitting(true)
    setError('')
    try {
      await onSubmit(content.trim())
      setContent('')
    } catch (err) {
      console.error('[Retrobook] Error al comentar:', err.message)
      setError(getErrorMessage(err, 'No se pudo publicar el comentario. Inténtalo de nuevo.'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="rb-comment-form" onSubmit={handleSubmit}>
      {error && <ErrorMessage message={error} />}
      <div className="rb-comment-form-row">
        <input
          type="text"
          className="rb-comment-form-input"
          placeholder="Escribe un comentario..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={MAX_CHARS}
          disabled={submitting}
          aria-label="Escribe un comentario"
        />
        <button
          type="submit"
          className="rb-btn rb-btn-primary"
          disabled={!content.trim() || submitting}
        >
          {submitting ? 'Enviando...' : 'Comentar'}
        </button>
      </div>
    </form>
  )
}

export default CommentForm
