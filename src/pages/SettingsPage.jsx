import EditProfileForm from '../components/profile/EditProfileForm.jsx'
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx'
import { useAuth } from '../hooks/useAuth.js'
import * as profileService from '../services/profileService.js'
import { uploadAvatar } from '../services/storageService.js'
import '../styles/profile.css'

function SettingsPage() {
  const { profile, user, loading, refreshProfile } = useAuth()

  async function handleSave({ fullName, bio, avatarFile }) {
    let avatarUrl = profile.avatar_url

    if (avatarFile) {
      const uploadResult = await uploadAvatar(user.id, avatarFile)
      avatarUrl = uploadResult.publicUrl
    }

    await profileService.updateProfile(user.id, { fullName, bio, avatarUrl })

    // Refresca el perfil en el contexto global para que Navbar, la barra
    // lateral y esta misma página se actualicen sin recargar (sección 18).
    await refreshProfile()
  }

  if (loading || !profile) {
    return <LoadingSpinner label="Cargando ajustes..." />
  }

  return (
    <div className="rb-card rb-settings">
      <h1>Configuración de la cuenta</h1>
      <EditProfileForm profile={profile} onSave={handleSave} />
    </div>
  )
}

export default SettingsPage
