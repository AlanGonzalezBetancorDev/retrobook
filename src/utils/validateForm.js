const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const USERNAME_REGEX = /^[a-zA-Z0-9_]+$/

export function validateLoginForm({ email, password }) {
  const errors = {}

  if (!email?.trim()) {
    errors.email = 'El correo electrónico es obligatorio.'
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Introduce un correo electrónico válido.'
  }

  if (!password) {
    errors.password = 'La contraseña es obligatoria.'
  }

  return errors
}

export function validateRegisterForm({ fullName, username, email, password, confirmPassword }) {
  const errors = {}

  if (!fullName?.trim()) {
    errors.fullName = 'El nombre completo es obligatorio.'
  }

  if (!username?.trim()) {
    errors.username = 'El nombre de usuario es obligatorio.'
  } else if (username.trim().length < 3 || username.trim().length > 20) {
    errors.username = 'El nombre de usuario debe tener entre 3 y 20 caracteres.'
  } else if (!USERNAME_REGEX.test(username.trim())) {
    errors.username = 'Solo se permiten letras, números y guiones bajos.'
  }

  if (!email?.trim()) {
    errors.email = 'El correo electrónico es obligatorio.'
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Introduce un correo electrónico válido.'
  }

  if (!password) {
    errors.password = 'La contraseña es obligatoria.'
  } else if (password.length < 8) {
    errors.password = 'La contraseña debe tener al menos 8 caracteres.'
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Confirma tu contraseña.'
  } else if (password && confirmPassword !== password) {
    errors.confirmPassword = 'Las contraseñas no coinciden.'
  }

  return errors
}

export function validateProfileForm({ fullName, bio }) {
  const errors = {}

  if (!fullName?.trim()) {
    errors.fullName = 'El nombre completo es obligatorio.'
  }

  if (bio && bio.length > 300) {
    errors.bio = 'La biografía no puede superar los 300 caracteres.'
  }

  return errors
}
