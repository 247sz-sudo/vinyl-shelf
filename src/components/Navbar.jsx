import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './Navbar.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const nav = useNavigate()

  function handleLogout() {
    logout()
    nav('/')
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-dot" />
          Vinyl Shelf
        </NavLink>

        <nav className="links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'link active' : 'link')}
          >
            Home
          </NavLink>

          {user && (
            <NavLink
              to="/collection"
              className={({ isActive }) => (isActive ? 'link active' : 'link')}
            >
              My Shelf
            </NavLink>
          )}

          {user ? (
            <>
              <span className="user">Hi, {user.username}</span>
              <button className="btn-ghost" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="link">
                Log in
              </NavLink>
              <NavLink to="/register" className="btn-primary">
                Sign up
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
