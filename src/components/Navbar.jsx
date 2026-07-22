import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import './Navbar.css';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navItems = [
    { label: 'home', path: '/' },
    { label: 'about', path: '/about' },
    { label: 'experience', path: '/experience' },
    { label: 'projects', path: '/projects' },
    { label: 'skills', path: '/skills' },
    { label: 'contact', path: '/contact' },
  ];

  return (
    <nav className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="topbar-brand" onClick={closeMobileMenu}>
          varun<span className="dot">.sql</span>
        </Link>

        {/* Desktop Links */}
        <ul className="topbar-links">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) => (isActive ? 'active-nav-link' : '')}
                end={item.path === '/'}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-dropdown">
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => (isActive ? 'active-nav-link' : '')}
                  onClick={closeMobileMenu}
                  end={item.path === '/'}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
