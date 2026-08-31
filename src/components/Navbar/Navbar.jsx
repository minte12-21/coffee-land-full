import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logoImg from '../../../images/favicon-trimmed.png';

// Section links point back at the homepage sections (works whether
// you're already on "/" or navigating in from another page like /menu).
// The Menu link is a real route, not a same-page anchor.
const NAV_LINKS = [
  { label: 'Home', href: '/#home' },
  { label: 'Rooms', href: '/#rooms' },
  { label: 'Menu', route: '/menu' },
  // { label: 'Terrace', href: '/#outdoor' },
  { label: 'Amenities', href: '/#amenities' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`clh-navbar ${scrolled ? 'clh-navbar--scrolled' : ''}`}>
      <div className="clh-navbar__inner">
        <Link to="/" className="clh-navbar__logo" onClick={closeMenu}>
          <img src={logoImg} alt="Logo" className="clh-navbar__logo" style={{ height: '70px', width: 'auto' }} />
          <span className="clh-navbar__logo-text">Coffee Land <em>Hotel</em></span>
        </Link>

        <nav className="clh-navbar__links clh-navbar__links--desktop" aria-label="Primary">
          {NAV_LINKS.map((l) =>
            l.route ? (
              <Link key={l.route} to={l.route} className="clh-navbar__link">{l.label}</Link>
            ) : (
              <a key={l.href} href={l.href} className="clh-navbar__link">{l.label}</a>
            )
          )}
          <a href="/#booking" className="btn-terracotta clh-navbar__cta">Book Your Stay</a>
        </nav>

        <button
          className={`clh-navbar__burger ${open ? 'clh-navbar__burger--open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>

      <nav className={`clh-navbar__mobile ${open ? 'clh-navbar__mobile--open' : ''}`} aria-label="Mobile">
        {NAV_LINKS.map((l) =>
          l.route ? (
            <Link key={l.route} to={l.route} className="clh-navbar__mobile-link" onClick={closeMenu}>{l.label}</Link>
          ) : (
            <a key={l.href} href={l.href} className="clh-navbar__mobile-link" onClick={closeMenu}>{l.label}</a>
          )
        )}
        <a href="/#booking" className="btn-terracotta clh-navbar__mobile-cta" onClick={closeMenu}>
          Book Your Stay
        </a>
      </nav>
    </header>
  );
}
