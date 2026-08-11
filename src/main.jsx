import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import AuthProvider from './contexts/AuthContext.jsx'
import EnvError from './components/ui/EnvError.jsx'
import { isSupabaseConfigured } from './lib/supabase.js'
import './styles/global.css'
import './styles/responsive.css'

const rootElement = document.getElementById('root')

createRoot(rootElement).render(
  <StrictMode>
    {isSupabaseConfigured ? (
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    ) : (
      <EnvError />
    )}
  </StrictMode>
)
