import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../components/auth/AuthForm.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { validateRegisterForm } from '../utils/validateForm.js'
import '../styles/auth.css'

function RegisterPage() {
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return // Evita envíos duplicados.

    setFormError('')
    setSuccessMessage('')
    const errors = validateRegisterForm(formData)
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return

    setSubmitting(true)
    const { data, error } = await signUp(formData)
    setSubmitting(false)

    if (error) {
      setFormError(error)
      return
    }

    // Si el proyecto de Supabase tiene activada la confirmación por correo,
    // signUp no devuelve una sesión activa todavía: hay que esperar a que
    // el usuario confirme su email antes de poder iniciar sesión.
    if (data?.session) {
      navigate('/', { replace: true })
    } else {
      setSuccessMessage(
        'Cuenta creada. Revisa tu correo electrónico para confirmar tu cuenta antes de iniciar sesión.'
      )
    }
  }

  return (
    <div className="rb-auth-page">
      <div className="rb-auth-brand">
        <h1>Retrobook</h1>
        <p>Crea tu cuenta y vuelve a la red social de siempre.</p>
      </div>

      {successMessage ? (
        <div className="rb-auth-box">
          <h2>Revisa tu correo</h2>
          <p>{successMessage}</p>
          <p className="rb-auth-switch">
            <Link to="/login">Ir a iniciar sesión</Link>
          </p>
        </div>
      ) : (
        <AuthForm
          title="Crear una cuenta"
          error={formError}
          submitLabel="Registrarme"
          submitting={submitting}
          onSubmit={handleSubmit}
          footer={
            <p className="rb-auth-switch">
              ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
            </p>
          }
        >
          <label htmlFor="fullName">Nombre completo</label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined}
          />
          {fieldErrors.fullName && (
            <p id="fullName-error" className="rb-field-error">
              {fieldErrors.fullName}
            </p>
          )}

          <label htmlFor="username">Nombre de usuario</label>
          <input
            id="username"
            type="text"
            name="username"
            autoComplete="username"
            value={formData.username}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.username)}
            aria-describedby={fieldErrors.username ? 'username-error' : undefined}
          />
          {fieldErrors.username && (
            <p id="username-error" className="rb-field-error">
              {fieldErrors.username}
            </p>
          )}

          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'email-error' : undefined}
          />
          {fieldErrors.email && (
            <p id="email-error" className="rb-field-error">
              {fieldErrors.email}
            </p>
          )}

          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            name="password"
            autoComplete="new-password"
            value={formData.password}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby={fieldErrors.password ? 'password-error' : undefined}
          />
          {fieldErrors.password && (
            <p id="password-error" className="rb-field-error">
              {fieldErrors.password}
            </p>
          )}

          <label htmlFor="confirmPassword">Confirmar contraseña</label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            autoComplete="new-password"
            value={formData.confirmPassword}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.confirmPassword)}
            aria-describedby={fieldErrors.confirmPassword ? 'confirmPassword-error' : undefined}
          />
          {fieldErrors.confirmPassword && (
            <p id="confirmPassword-error" className="rb-field-error">
              {fieldErrors.confirmPassword}
            </p>
          )}
        </AuthForm>
      )}
    </div>
  )
}

export default RegisterPage
