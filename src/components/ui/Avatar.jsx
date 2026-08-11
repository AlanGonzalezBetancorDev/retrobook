const DEFAULT_AVATAR = '/default-avatar.svg'

function Avatar({ src, alt = 'Avatar de usuario', size = 40 }) {
  return (
    <img
      className="rb-avatar"
      src={src || DEFAULT_AVATAR}
      alt={alt}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      onError={(e) => {
        e.currentTarget.onerror = null
        e.currentTarget.src = DEFAULT_AVATAR
      }}
    />
  )
}

export default Avatar
