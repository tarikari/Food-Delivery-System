import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu as MenuIcon, ShoppingCart, X } from 'lucide-react'
import './Navbar.css'

const links = [
  { label: 'Menu', to: '/menu' },
  { label: 'Home', to: '/' },
  { label: 'Checkout', to: '/checkout' },
  { label: 'Cart', to: '/cart', icon: ShoppingCart },
  { label: 'Restaurants', to: '/restaurants' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <NavLink className="navbar-brand" to="/" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>Savor</span>
        </NavLink>

        <button
          className="navbar-toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} /> : <MenuIcon size={22} />}
        </button>

        <div
          className={`navbar-links${isOpen ? ' is-open' : ''}`}
          id="primary-navigation"
        >
          {links.map(({ label, to, icon: Icon }) => (
            <NavLink
              className={({ isActive }) =>
                `navbar-link${isActive ? ' is-active' : ''}`
              }
              end={to === '/'}
              key={to}
              to={to}
              onClick={closeMenu}
            >
              {Icon && <Icon size={17} aria-hidden="true" />}
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar