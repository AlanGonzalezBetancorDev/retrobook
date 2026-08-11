import { Link } from 'react-router-dom'
import Avatar from '../ui/Avatar.jsx'
import { useAuth } from '../../hooks/useAuth.js'

function LeftSidebar() {
  const { profile, user } = useAuth()
  const profileHref = profile ? `/profile/${profile.username}` : '/settings'
  const displayName = profile?.full_name || user?.email || 'Mi cuenta'

  return (
    <div className="rb-sidebar">
      <div className="rb-sidebar-user">
        <Avatar size={40} src={profile?.avatar_url} alt={`Avatar de ${displayName}`} />
        <span className="rb-sidebar-username">{displayName}</span>
      </div>

      <ul className="rb-sidebar-links">
        <li>
          <Link to="/">Noticias</Link>
        </li>
        <li>
          <Link to={profileHref}>Mi perfil</Link>
        </li>
        <li>
          <Link to={profileHref}>Mis publicaciones</Link>
        </li>
        <li>
          <Link to="/settings">Configuración</Link>
        </li>
        <li>
          <span className="rb-sidebar-soon">Amigos (Próximamente)</span>
        </li>
        <li>
          <Link to={profileHref}>Fotos</Link>
        </li>
      </ul>
    </div>
  )
}

export default LeftSidebar
