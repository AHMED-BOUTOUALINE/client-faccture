import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">💼</span>
          <span className="logo-text">Gestion</span>
        </Link>
        <div className="navbar-links">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            <span className="nav-icon">🏠</span>
            Accueil
          </Link>
          <Link 
            to="/clients" 
            className={`nav-link ${isActive('/clients') ? 'active' : ''}`}
          >
            <span className="nav-icon">👥</span>
            Clients
          </Link>
          <Link 
            to="/factures" 
            className={`nav-link ${isActive('/factures') ? 'active' : ''}`}
          >
            <span className="nav-icon">📊</span>
            Factures
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

