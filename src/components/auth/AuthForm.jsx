import ErrorMessage from '../ui/ErrorMessage.jsx'

function AuthForm({ title, error, submitLabel, submitting, onSubmit, children, footer }) {
  return (
    <form className="rb-auth-box" onSubmit={onSubmit} noValidate>
      <h2>{title}</h2>

      {error && <ErrorMessage message={error} />}

      {children}

      <button type="submit" className="rb-btn rb-btn-primary" disabled={submitting}>
        {submitting ? 'Procesando...' : submitLabel}
      </button>

      {footer}
    </form>
  )
}

export default AuthForm
