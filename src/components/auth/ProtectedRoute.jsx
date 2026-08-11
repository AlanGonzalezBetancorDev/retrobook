import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import LoadingSpinner from '../ui/LoadingSpinner.jsx'

// Envuelve las rutas privadas: si todavía se está comprobando la sesión,
// muestra un loading; si no hay usuario, redirige a /login (sección 5 del spec).
function ProtectedRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return <LoadingSpinner label="Comprobando sesión..." />
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
