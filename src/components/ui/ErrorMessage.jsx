function ErrorMessage({ message = 'Ha ocurrido un error inesperado.' }) {
  return (
    <div className="rb-error-message" role="alert">
      <p>{message}</p>
    </div>
  )
}

export default ErrorMessage
