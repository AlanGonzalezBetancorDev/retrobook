function LoadingSpinner({ label = 'Cargando...' }) {
  return (
    <div className="rb-loading" role="status" aria-live="polite">
      <span className="rb-loading-spinner" aria-hidden="true" />
      <span className="rb-loading-label">{label}</span>
    </div>
  )
}

export default LoadingSpinner
