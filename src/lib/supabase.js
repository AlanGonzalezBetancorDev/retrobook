import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Bandera para que el resto de la app (y main.jsx) puedan comprobar si
// Supabase está correctamente configurado antes de intentar usarlo.
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

if (!isSupabaseConfigured) {
  console.error(
    '[Retrobook] Faltan VITE_SUPABASE_URL y/o VITE_SUPABASE_ANON_KEY. ' +
      'Copia .env.example como .env en la raíz del proyecto y completa los valores ' +
      'con los datos de tu proyecto de Supabase (Settings > API).'
  )
}

// Si faltan las variables no lanzamos un error aquí: así el resto del
// código puede comprobar isSupabaseConfigured y main.jsx puede mostrar una
// pantalla de error clara en vez de una pantalla en blanco.
export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null
