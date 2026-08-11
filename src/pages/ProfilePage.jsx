import { Link, useParams } from 'react-router-dom'
import ProfileHeader from '../components/profile/ProfileHeader.jsx'
import PostCard from '../components/feed/PostCard.jsx'
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useProfile } from '../hooks/useProfile.js'
import '../styles/profile.css'

function ProfilePage() {
  const { username } = useParams()
  const { user } = useAuth()
  const { profile, posts, loading, error, notFound, removePost } = useProfile(username)

  if (loading) {
    return <LoadingSpinner label="Cargando perfil..." />
  }

  if (notFound) {
    return (
      <div className="rb-card">
        <EmptyState message={`No existe ningún usuario con el nombre "${username}".`} />
        <p className="rb-profile-back">
          <Link to="/">Volver al inicio</Link>
        </p>
      </div>
    )
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

  const isOwnProfile = user?.id === profile.id

  return (
    <div className="rb-profile">
      <ProfileHeader profile={profile} postCount={posts.length} isOwnProfile={isOwnProfile} />

      {posts.length === 0 ? (
        <EmptyState message="Este usuario todavía no tiene publicaciones." />
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} onDelete={removePost} />)
      )}
    </div>
  )
}

export default ProfilePage
