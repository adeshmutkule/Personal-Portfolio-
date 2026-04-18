import { NavLink } from 'react-router-dom';
import { navLinks } from '../data/siteData';

export function Navbar({ isSolid, menuOpen, onToggle, onCloseMenu }) {
  return (
    <nav className={`navbar navbar-expand-lg fixed-top site-navbar${isSolid ? ' nav-solid' : ''}`} data-navbar>
      <div className="container">
        <NavLink className="brand-link" to="/" onClick={onCloseMenu}>
          <img src="/icons/logo-mark.svg" alt="Adesh logo" />
          <span>Adesh Mutkule</span>
        </NavLink>
        <button
          className="navbar-toggler text-white"
          type="button"
          aria-controls="mainNav"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={onToggle}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`} id="mainNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.to}>
                <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to={link.to} onClick={onCloseMenu}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}