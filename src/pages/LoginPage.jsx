import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../components/auth/AuthForm.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { validateLoginForm } from '../utils/validateForm.js'
import '../styles/auth.css'

function LoginPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({ email: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return // Evita envíos duplicados.

    setFormError('')
    const errors = validateLoginForm(formData)
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return

    setSubmitting(true)
    const { error } = await signIn(formData)
    setSubmitting(false)

    if (error) {
      setFormError(error)
      return
    }

    navigate('/', { replace: true })
  }

  return (
    <div className="rb-auth-page">
      <div className="rb-auth-brand">
        <h1>Retrobook</h1>
        <p>Conecta con tus amigos, al estilo de siempre.</p>
      </div>

      <AuthForm
        title="Iniciar sesión"
        error={formError}
        submitLabel="Iniciar sesión"
        submitting={submitting}
        onSubmit={handleSubmit}
        footer={
          <p className="rb-auth-switch">
            ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
          </p>
        }
      >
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
          autoComplete="current-password"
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
      </AuthForm>
    </div>
  )
}

export default LoginPage
