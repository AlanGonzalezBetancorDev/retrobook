import { Link, useNavigate } from 'react-router-dom'
import SearchBar from './SearchBar.jsx'
import { useAuth } from '../../hooks/useAuth.js'

function Navbar() {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <header className="rb-navbar">
      <div className="rb-navbar-inner">
        <Link to="/" className="rb-logo">
          Retrobook
        </Link>

        <SearchBar />

        <nav className="rb-navbar-links" aria-label="Navegación principal">
          <Link to="/" className="rb-navbar-link">
            Inicio
          </Link>
          <Link
            to={profile ? `/profile/${profile.username}` : '/settings'}
            className="rb-navbar-link"
          >
            Perfil
          </Link>
          <button type="button" className="rb-navbar-link rb-navbar-logout" onClick={handleLogout}>
            Salir
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
