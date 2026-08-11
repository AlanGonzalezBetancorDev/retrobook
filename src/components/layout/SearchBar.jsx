import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import UserCard from '../profile/UserCard.jsx'
import * as profileService from '../../services/profileService.js'

const DEBOUNCE_MS = 300

function SearchBar() {
  const navigate = useNavigate()
  const containerRef = useRef(null)

  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [searched, setSearched] = useState(false)
  const [searchError, setSearchError] = useState('')

  // Debounce propio con setTimeout/clearTimeout, sin librerías externas.
  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) {
      setResults([])
      setSearched(false)
      setSearchError('')
      return
    }

    setLoading(true)
    setSearchError('')
    const timeoutId = setTimeout(async () => {
      try {
        const data = await profileService.searchUsers(trimmed)
        setResults(data)
      } catch (err) {
        console.error('[Retrobook] Error al buscar usuarios:', err.message)
        setResults([])
        setSearchError('No se pudo completar la búsqueda. Inténtalo de nuevo.')
      } finally {
        setLoading(false)
        setSearched(true)
      }
    }, DEBOUNCE_MS)

    return () => clearTimeout(timeoutId)
  }, [query])

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSelect(username) {
    setOpen(false)
    setQuery('')
    navigate(`/profile/${username}`)
  }

  const showDropdown = open && query.trim().length > 0

  return (
    <div className="rb-search" role="search" ref={containerRef}>
      <input
        type="search"
        className="rb-search-input"
        placeholder="Buscar personas..."
        aria-label="Buscar usuarios por nombre o nombre de usuario"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
      />
      {showDropdown && (
        <div className="rb-search-results" aria-label="Resultados de búsqueda">
          {loading ? (
            <p className="rb-search-empty">Buscando...</p>
          ) : searchError ? (
            <p className="rb-search-empty">{searchError}</p>
          ) : results.length === 0 && searched ? (
            <p className="rb-search-empty">No se encontraron usuarios.</p>
          ) : (
            results.map((user) => (
              <UserCard key={user.id} user={user} onClick={() => handleSelect(user.username)} />
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default SearchBar
