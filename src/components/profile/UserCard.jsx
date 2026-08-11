import { Link } from 'react-router-dom'
import Avatar from '../ui/Avatar.jsx'

// Resumen reutilizable de un usuario, usado en resultados de búsqueda
// (con onClick) y en la lista de usuarios sugeridos (como enlace directo).
function UserCard({ user, onClick, avatarSize = 28 }) {
  const content = (
    <>
      <Avatar size={avatarSize} src={user.avatar_url} alt={`Avatar de ${user.full_name}`} />
      <span className="rb-user-card-text">
        <span className="rb-user-card-name">{user.full_name}</span>
        <span className="rb-user-card-username">@{user.username}</span>
      </span>
    </>
  )

  if (onClick) {
    return (
      <button type="button" className="rb-user-card" onClick={onClick}>
        {content}
      </button>
    )
  }

  return (
    <Link to={`/profile/${user.username}`} className="rb-user-card">
      {content}
    </Link>
  )
}

export default UserCard
