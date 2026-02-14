import { useState, useCallback } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'schedule', label: 'Schedule' },
  { id: 'teams', label: 'Teams' },
  { id: 'venues', label: 'Venues' },
  { id: 'standings', label: 'Standings' },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  const handleClick = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  }, []);

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-inner container">
        <a href="#" className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          🏏 <span>CWC 2027</span>
        </a>

        <button
          className={`navbar-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>

        <ul className={`navbar-links ${menuOpen ? 'show' : ''}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                className={`navbar-link ${active === link.id ? 'active' : ''}`}
                onClick={() => handleClick(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <button className="navbar-cta" onClick={() => handleClick('schedule')}>
              Get Tickets
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}