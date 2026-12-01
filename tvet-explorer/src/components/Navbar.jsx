import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import './Navbar.css';

const navLinks = [
  { label: 'Utama', to: '/' },
  { label: 'Berita TVET', to: '/berita' },
  { label: 'Bidang TVET', to: '/bidang' },
  { label: 'Direktori Kursus', to: '/kursus' },
  { label: 'Laluan Kelayakan', to: '/laluan' },
  { label: 'Mengenai TVET', to: '/mengenai' },
];

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="nav-brand">
          <img src="/images/tvet-explorer-logo.png" alt="TVET Explorer" className="nav-logo" />
        </Link>

        <div className="nav-links">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={isActive(link.to) ? 'active' : ''}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {menuOpen && (
        <div className="nav-mobile-menu">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={isActive(link.to) ? 'active' : ''}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
