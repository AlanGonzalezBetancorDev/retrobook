import LikeButton from './LikeButton.jsx'

function PostActions({
  liked,
  likeCount,
  likeLoading,
  commentCount,
  commentCountLoading,
  onToggleLike,
  toggling,
  onToggleComments,
  commentsOpen,
}) {
  return (
    <div className="rb-post-actions">
      <LikeButton
        liked={liked}
        count={likeCount}
        onToggle={onToggleLike}
        disabled={toggling}
        loading={likeLoading}
      />
      <button type="button" className="rb-post-action-btn" onClick={onToggleComments}>
        {commentsOpen
          ? 'Ocultar comentarios'
          : `Comentarios${commentCountLoading ? '' : ` · ${commentCount}`}`}
      </button>
    </div>
  )
}

export default PostActions
