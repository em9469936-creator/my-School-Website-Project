import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user } = useAuth()
  const closeMenu = () => setMenuOpen(false)
  const navClass = ({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="site-brand" to="/" onClick={closeMenu} aria-label="St Martin School home">
          <img src="/images/St. Martin Excellence Crest.png" alt="St Martin school crest" />
          <span><strong>St Martin</strong><small>Mixed & Boarding Secondary School</small></span>
        </Link>
        <button className="site-menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`site-navigation${menuOpen ? ' is-open' : ''}`} id="site-navigation">
          {user ? <>
            <nav className="site-nav-links" aria-label="Main navigation">
              <NavLink end to="/" className={navClass} onClick={closeMenu}>Home</NavLink>
              <NavLink to="/about" className={navClass} onClick={closeMenu}>About</NavLink>
              <NavLink to="/admissions" className={navClass} onClick={closeMenu}>Admissions</NavLink>
              <NavLink to="/academics" className={navClass} onClick={closeMenu}>Academics</NavLink>
              <NavLink to="/news" className={navClass} onClick={closeMenu}>News & events</NavLink>
              <NavLink to="/resources" className={navClass} onClick={closeMenu}>Resources</NavLink>
              <NavLink to="/staff" className={navClass} onClick={closeMenu}>Staff</NavLink>
              <NavLink to="/nemis" className={navClass} onClick={closeMenu}>NEMIS</NavLink>
            </nav>
            <span className="site-user-name">{user.name}</span>
            <div className="site-account-links"><NavLink to="/logout" className="site-login-link" onClick={closeMenu}>Logout</NavLink></div>
            <div className="site-utility-links"><Link to="/privacy" onClick={closeMenu}>Privacy</Link></div>
          </> : <div className="site-account-links">
            <NavLink to="/login" className="site-login-link" onClick={closeMenu}>Login</NavLink>
            <NavLink to="/register" className="site-register-link" onClick={closeMenu}>Register</NavLink>
          </div>}
        </div>
      </div>
    </header>
  )
}

export default Navbar
