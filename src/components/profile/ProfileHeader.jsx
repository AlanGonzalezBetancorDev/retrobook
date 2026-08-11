import { Link } from 'react-router-dom'
import Avatar from '../ui/Avatar.jsx'
import { formatFullDate } from '../../utils/formatDate.js'

function ProfileHeader({ profile, postCount, isOwnProfile }) {
  return (
    <header className="rb-card rb-profile-header">
      <Avatar size={80} src={profile.avatar_url} alt={`Avatar de ${profile.full_name}`} />
      <div>
        <h1 className="rb-profile-name">{profile.full_name}</h1>
        <p className="rb-profile-username">@{profile.username}</p>
        {profile.bio && <p className="rb-profile-bio">{profile.bio}</p>}
        <p className="rb-profile-meta">
          Se unió el {formatFullDate(profile.created_at)} · {postCount}{' '}
          {postCount === 1 ? 'publicación' : 'publicaciones'}
        </p>
      </div>

      {isOwnProfile && (
        <Link to="/settings" className="rb-btn rb-profile-edit-btn">
          Editar perfil
        </Link>
      )}
    </header>
  )
}

export default ProfileHeader
