import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import TextType from './TextType';

const links = [
  ['/work', 'Work'],
  ['/about', 'About'],
  ['/resume', 'Resume'],
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="wrap">
        <Link to="/" className="logo" onClick={close}>
          <TextType text={['Mojica']} typingSpeed={75} showCursor cursorCharacter="|" />
        </Link>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'close' : 'menu'}
        </button>
        <nav id="site-nav" className={`nav${open ? ' open' : ''}`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={close} className={({ isActive }) => (isActive ? 'active' : '')}>
              {label}
            </NavLink>
          ))}
          <a className="ext" href="https://github.com/SebasMojica" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a className="ext" href="https://linkedin.com/in/sebastian-mojica-73352a253" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
