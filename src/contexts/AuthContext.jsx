import { createContext, useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase.js'
import * as authService from '../services/authService.js'
import { getProfileById } from '../services/profileService.js'

export const AuthContext = createContext(undefined)

function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadProfile = useCallback(async (userId) => {
    if (!userId) {
      setProfile(null)
      return
    }
    try {
      const data = await getProfileById(userId)
      setProfile(data)
    } catch (error) {
      // El perfil puede no existir todavía si las tablas de Supabase (Fase 3)
      // no se han creado aún, o si el trigger de creación automática falló.
      // No rompemos la app por esto: simplemente no hay datos de perfil.
      console.error('[Retrobook] No se pudo cargar el perfil:', error.message)
      setProfile(null)
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    supabase.auth
      .getSession()
      .then(({ data: { session: currentSession } }) => {
        if (!isMounted) return
        setSession(currentSession)
        loadProfile(currentSession?.user?.id).finally(() => {
          if (isMounted) setLoading(false)
        })
      })
      .catch((error) => {
        // Sin este catch, un fallo aquí dejaría la app "Comprobando
        // sesión..." para siempre, porque setLoading(false) nunca se
        // llamaría.
        console.error('[Retrobook] Error al comprobar la sesión:', error.message)
        if (isMounted) setLoading(false)
      })

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
      loadProfile(newSession?.user?.id)
    })

    return () => {
      isMounted = false
      authListener.subscription.unsubscribe()
    }
  }, [loadProfile])

  const signUp = useCallback(async (formValues) => {
    return authService.signUp(formValues)
  }, [])

  const signIn = useCallback(async (formValues) => {
    return authService.signIn(formValues)
  }, [])

  const signOut = useCallback(async () => {
    return authService.signOut()
  }, [])

  // Vuelve a cargar el perfil del usuario actual desde la base de datos.
  // Se usa tras editar el perfil en Ajustes (Fase 6), para que Navbar, la
  // barra lateral y la propia página de ajustes reflejen los cambios sin
  // necesidad de recargar la página.
  const refreshProfile = useCallback(async () => {
    if (!session?.user?.id) return
    await loadProfile(session.user.id)
  }, [session, loadProfile])

  const value = {
    session,
    user: session?.user ?? null,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    refreshProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
