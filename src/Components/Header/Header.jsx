import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="logo">

        <Link to="/">
        <a href="/">
    <img
      src="/logo.png"
      alt="Belle & Bloom Cosmetics and Accessories"
    />
  </a></Link>
      </div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;