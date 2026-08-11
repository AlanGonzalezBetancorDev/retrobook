import { useEffect, useState } from 'react'
import UserCard from '../profile/UserCard.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import * as profileService from '../../services/profileService.js'

function RightSidebar() {
  const { user } = useAuth()
  const [suggested, setSuggested] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    let isMounted = true
    profileService
      .getSuggestedUsers(user.id)
      .then((data) => {
        if (isMounted) setSuggested(data)
      })
      .catch((err) => {
        console.error('[Retrobook] Error al cargar sugerencias:', err.message)
        if (isMounted) setLoadError(true)
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [user.id])

  return (
    <div className="rb-sidebar rb-sidebar-right">
      <section className="rb-widget">
        <h2 className="rb-widget-title">Sugerencias</h2>
        {loading ? (
          <p className="rb-widget-empty">Cargando...</p>
        ) : loadError ? (
          <p className="rb-widget-empty">No se pudieron cargar las sugerencias.</p>
        ) : suggested.length === 0 ? (
          <p className="rb-widget-empty">No hay más usuarios que sugerir todavía.</p>
        ) : (
          <ul className="rb-suggested-list">
            {suggested.map((person) => (
              <li key={person.id}>
                <UserCard user={person} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rb-widget">
        <h2 className="rb-widget-title">Actividad reciente</h2>
        <p className="rb-widget-empty">Próximamente.</p>
      </section>

      <section className="rb-widget rb-widget-note">
        <p>Este es un proyecto de portfolio construido con React y Supabase.</p>
      </section>

      <footer className="rb-footer">Retrobook © 2026</footer>
    </div>
  )
}

export default RightSidebar
