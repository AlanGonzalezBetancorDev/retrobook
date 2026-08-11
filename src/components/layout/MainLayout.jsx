import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import LeftSidebar from './LeftSidebar.jsx'
import RightSidebar from './RightSidebar.jsx'
import '../../styles/layout.css'

function MainLayout() {
  return (
    <div className="rb-app">
      <Navbar />
      <div className="rb-container">
        <aside className="rb-col rb-col-left" aria-label="Navegación lateral">
          <LeftSidebar />
        </aside>
        <main className="rb-col rb-col-main">
          <Outlet />
        </main>
        <aside className="rb-col rb-col-right" aria-label="Contenido secundario">
          <RightSidebar />
        </aside>
      </div>
    </div>
  )
}

export default MainLayout
