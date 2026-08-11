function EmptyState({ message = 'No hay nada que mostrar todavía.' }) {
  return (
    <div className="rb-empty-state">
      <p>{message}</p>
    </div>
  )
}

export default EmptyState
