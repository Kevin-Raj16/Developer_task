import React, { useState } from "react";
import "./Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(prev => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">EternaCloud</div>
      </div>

      {/* Desktop Navigation (hidden on small screens) */}
      <nav className="nav-links">
        <a href="#whatwedo">What we do</a>
        <a href="#approach">Our approach</a>
        <a href="#aboutus">About us</a>
      </nav>

      <div className="header-right">
        <button className="contact-btn">Contact</button>

        {/* Hamburger (visible on small screens) */}
        <button
          className={`hamburger ${isMenuOpen ? "is-open" : ""}`}
          onClick={toggleMenu}
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`sidebar ${isMenuOpen ? "open" : ""}`} aria-hidden={!isMenuOpen}>
        <button className="close-btn" onClick={closeMenu} aria-label="Close menu">
          &times;
        </button>

        <nav className="sidebar-nav">
          <a href="#whatwedo" onClick={closeMenu}>What we do</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#aboutus" onClick={closeMenu}>About us</a>
        </nav>
      </aside>

      {/* Overlay */}
      {isMenuOpen && <div className="overlay" onClick={closeMenu} />}
    </header>
  );
};

export default Header;
