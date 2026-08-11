import { useEffect, useRef } from 'react'

function ConfirmDialog({
  open,
  title = 'Confirmar acción',
  message,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  onConfirm,
  onCancel,
}) {
  const confirmButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return

    confirmButtonRef.current?.focus()

    function handleKeyDown(e) {
      if (e.key === 'Escape') onCancel?.()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onCancel])

  if (!open) return null

  return (
    <div className="rb-dialog-overlay" role="presentation" onClick={onCancel}>
      <div
        className="rb-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="rb-dialog-title"
        aria-describedby="rb-dialog-message"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="rb-dialog-title">{title}</h2>
        <p id="rb-dialog-message">{message}</p>
        <div className="rb-dialog-actions">
          <button type="button" className="rb-btn" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button
            type="button"
            className="rb-btn rb-btn-danger"
            ref={confirmButtonRef}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDialog
