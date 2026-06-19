import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import pages from './pagesManifest.json';

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="app-topbar">
        <button
          className="app-burger"
          aria-label="Toggle navigation"
          onClick={() => setOpen(o => !o)}
        >
          ☰
        </button>
        <span className="app-brand">AdvisorMatch&nbsp;AI</span>
        <span className="app-subbrand">UI Prototype Walkthrough</span>
      </header>

      <nav className={`app-sidebar ${open ? 'open' : ''}`}>
        <div className="app-sidebar-head">Pages</div>
        <ul>
          {pages.map(p => (
            <li key={p.route}>
              <NavLink
                to={p.route}
                end={p.route === '/'}
                className={({ isActive }) => (isActive ? 'active' : '')}
                onClick={() => setOpen(false)}
              >
                {p.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {open && <div className="app-overlay" onClick={() => setOpen(false)} />}
    </>
  );
}
