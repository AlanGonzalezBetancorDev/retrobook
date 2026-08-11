function LikeButton({ liked, count, onToggle, disabled, loading }) {
  return (
    <button
      type="button"
      className={`rb-like-btn${liked ? ' rb-like-btn-active' : ''}`}
      onClick={onToggle}
      disabled={disabled || loading}
      aria-pressed={liked}
    >
      {liked ? 'Ya no me gusta' : 'Me gusta'}
      {loading ? '' : ` · ${count}`}
    </button>
  )
}

export default LikeButton
