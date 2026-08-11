import { useRef, useState } from 'react'
import Avatar from '../ui/Avatar.jsx'
import ErrorMessage from '../ui/ErrorMessage.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { getErrorMessage } from '../../utils/getErrorMessage.js'
import { validateImageFile, POST_IMAGE_MAX_BYTES, POST_IMAGE_MAX_MB } from '../../services/storageService.js'

const MAX_CHARS = 1000

function CreatePost({ onCreate }) {
  const { profile } = useAuth()
  const fileInputRef = useRef(null)

  const [content, setContent] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleImageChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    const validationError = validateImageFile(file, POST_IMAGE_MAX_BYTES)
    if (validationError) {
      setError(validationError)
      e.target.value = ''
      return
    }

    setError('')
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  function handleRemoveImage() {
    setImageFile(null)
    setImagePreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return // Evita envíos duplicados.
    if (!content.trim()) return

    setError('')
    setSubmitting(true)
    try {
      await onCreate({ content: content.trim(), imageFile })
      setContent('')
      handleRemoveImage()
    } catch (err) {
      console.error('[Retrobook] Error al publicar:', err.message)
      setError(getErrorMessage(err, 'No se pudo publicar. Inténtalo de nuevo.'))
    } finally {
      setSubmitting(false)
    }
  }

  const canSubmit = content.trim().length > 0 && !submitting

  return (
    <form className="rb-card rb-create-post" onSubmit={handleSubmit}>
      <div className="rb-create-post-row">
        <Avatar size={40} src={profile?.avatar_url} alt="Tu avatar" />
        <textarea
          className="rb-create-post-input"
          placeholder="¿Qué estás pensando?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={MAX_CHARS}
          aria-label="Escribe una publicación"
          disabled={submitting}
        />
      </div>

      {imagePreview && (
        <div className="rb-create-post-preview">
          <img src={imagePreview} alt="Vista previa de la imagen a publicar" />
          <button
            type="button"
            className="rb-btn"
            onClick={handleRemoveImage}
            disabled={submitting}
          >
            Quitar imagen
          </button>
        </div>
      )}

      {error && <ErrorMessage message={error} />}

      <div className="rb-create-post-footer">
        <label className="rb-attach-label">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleImageChange}
            disabled={submitting}
            className="rb-attach-input"
          />
          Adjuntar imagen (máx. {POST_IMAGE_MAX_MB} MB)
        </label>

        <span className="rb-char-counter">
          {content.length}/{MAX_CHARS}
        </span>

        <button type="submit" className="rb-btn rb-btn-primary" disabled={!canSubmit}>
          {submitting ? 'Publicando...' : 'Publicar'}
        </button>
      </div>
    </form>
  )
}

export default CreatePost
