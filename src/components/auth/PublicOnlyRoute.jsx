import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import LoadingSpinner from '../ui/LoadingSpinner.jsx'

// Envuelve /login y /register: si el usuario ya tiene sesión iniciada y
// visita alguna de estas rutas, lo redirige al feed (sección 5 del spec).
function PublicOnlyRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return <LoadingSpinner label="Comprobando sesión..." />
  }

  if (user) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default PublicOnlyRoute
