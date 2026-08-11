import { useState, useRef } from 'react'
import Avatar from '../ui/Avatar.jsx'
import ErrorMessage from '../ui/ErrorMessage.jsx'
import { validateProfileForm } from '../../utils/validateForm.js'
import { getErrorMessage } from '../../utils/getErrorMessage.js'
import { validateImageFile, AVATAR_MAX_BYTES, AVATAR_MAX_MB } from '../../services/storageService.js'

function EditProfileForm({ profile, onSave }) {
  const fileInputRef = useRef(null)

  const [fullName, setFullName] = useState(profile.full_name || '')
  const [bio, setBio] = useState(profile.bio || '')
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(profile.avatar_url || null)

  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleAvatarChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    const validationError = validateImageFile(file, AVATAR_MAX_BYTES)
    if (validationError) {
      setFormError(validationError)
      e.target.value = ''
      return
    }

    setFormError('')
    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return // Evita envíos duplicados.

    setFormError('')
    setSuccessMessage('')
    const errors = validateProfileForm({ fullName, bio })
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return

    setSubmitting(true)
    try {
      await onSave({ fullName: fullName.trim(), bio: bio.trim(), avatarFile })
      setAvatarFile(null)
      setSuccessMessage('Perfil actualizado correctamente.')
    } catch (err) {
      console.error('[Retrobook] Error al guardar el perfil:', err.message)
      setFormError(getErrorMessage(err, 'No se pudo guardar el perfil. Inténtalo de nuevo.'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {formError && <ErrorMessage message={formError} />}
      {successMessage && <p className="rb-form-success">{successMessage}</p>}

      <div className="rb-edit-avatar-row">
        <Avatar size={64} src={avatarPreview} alt="Vista previa de tu avatar" />
        <label className="rb-attach-label">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleAvatarChange}
            disabled={submitting}
            className="rb-attach-input"
          />
          Cambiar avatar (máx. {AVATAR_MAX_MB} MB)
        </label>
      </div>

      <label htmlFor="fullName">Nombre completo</label>
      <input
        id="fullName"
        type="text"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        disabled={submitting}
        aria-invalid={Boolean(fieldErrors.fullName)}
        aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined}
      />
      {fieldErrors.fullName && (
        <p id="fullName-error" className="rb-field-error">
          {fieldErrors.fullName}
        </p>
      )}

      <label htmlFor="username">Nombre de usuario</label>
      <input id="username" type="text" value={profile.username} disabled readOnly />
      <p className="rb-field-hint">El nombre de usuario no se puede cambiar.</p>

      <label htmlFor="bio">Biografía</label>
      <textarea
        id="bio"
        rows={3}
        maxLength={300}
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        disabled={submitting}
        aria-invalid={Boolean(fieldErrors.bio)}
        aria-describedby={fieldErrors.bio ? 'bio-error' : undefined}
      />
      {fieldErrors.bio && (
        <p id="bio-error" className="rb-field-error">
          {fieldErrors.bio}
        </p>
      )}

      <button type="submit" className="rb-btn rb-btn-primary" disabled={submitting}>
        {submitting ? 'Guardando...' : 'Guardar cambios'}
      </button>
    </form>
  )
}

export default EditProfileForm
