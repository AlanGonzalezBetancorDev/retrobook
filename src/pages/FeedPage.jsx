import CreatePost from '../components/feed/CreatePost.jsx'
import PostCard from '../components/feed/PostCard.jsx'
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import { usePosts } from '../hooks/usePosts.js'
import '../styles/feed.css'

function FeedPage() {
  const { posts, loading, error, addPost, removePost } = usePosts()

  return (
    <div className="rb-feed">
      <h1 className="rb-feed-heading">Noticias &rsaquo; Más recientes</h1>
      <CreatePost onCreate={addPost} />

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <LoadingSpinner label="Cargando publicaciones..." />
      ) : posts.length === 0 ? (
        <EmptyState message="Todavía no hay publicaciones. ¡Sé el primero en publicar algo!" />
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} onDelete={removePost} />)
      )}
    </div>
  )
}

export default FeedPage
