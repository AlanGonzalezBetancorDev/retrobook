import { supabase } from '../lib/supabase.js'

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export const POST_IMAGE_MAX_BYTES = 5 * 1024 * 1024 // 5 MB
export const POST_IMAGE_MAX_MB = POST_IMAGE_MAX_BYTES / (1024 * 1024)

export const AVATAR_MAX_BYTES = 2 * 1024 * 1024 // 2 MB
export const AVATAR_MAX_MB = AVATAR_MAX_BYTES / (1024 * 1024)

// Valida tipo y tamaño en el frontend, además de la validación a nivel de
// bucket ya configurada en supabase/storage.sql (defensa en profundidad).
export function validateImageFile(file, maxSizeBytes) {
  if (!file) {
    return 'Selecciona un archivo.'
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    return 'Formato no admitido. Usa JPG, PNG, WEBP o GIF.'
  }
  if (file.size > maxSizeBytes) {
    const maxMb = (maxSizeBytes / (1024 * 1024)).toFixed(1)
    return `El archivo supera el tamaño máximo permitido (${maxMb} MB).`
  }
  return null
}

// Genera una ruta única dentro de la carpeta del propio usuario. Las
// políticas de Storage (supabase/storage.sql) exigen que el primer
// segmento de la ruta coincida con auth.uid(), por eso el archivo siempre
// se guarda como "{bucket}/{userId}/nombre-unico.ext" para evitar
// colisiones entre archivos de distintos usuarios.
function buildFilePath(userId, file) {
  const extension = file.name.split('.').pop()
  const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`
  return `${userId}/${uniqueName}`
}

async function uploadImage(bucket, userId, file, maxSizeBytes) {
  const validationError = validateImageFile(file, maxSizeBytes)
  if (validationError) {
    throw new Error(validationError)
  }

  const path = buildFilePath(userId, file)

  const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  })

  if (uploadError) {
    throw uploadError
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return { path, publicUrl: data.publicUrl }
}

export async function uploadPostImage(userId, file) {
  return uploadImage('post-images', userId, file, POST_IMAGE_MAX_BYTES)
}

export async function uploadAvatar(userId, file) {
  return uploadImage('avatars', userId, file, AVATAR_MAX_BYTES)
}
