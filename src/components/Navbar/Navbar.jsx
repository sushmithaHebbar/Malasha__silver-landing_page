import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo-container">
          <h1 className="logo-title">MAHALASA</h1>
          <p className="logo-subtitle">Silver Shoppy Pvt. Ltd.</p>
        </div>
        
        <div className="menu-icon" onClick={toggleMenu}>
          <div className={`bar ${isMenuOpen ? 'open' : ''}`}></div>
          <div className={`bar ${isMenuOpen ? 'open' : ''}`}></div>
          <div className={`bar ${isMenuOpen ? 'open' : ''}`}></div>
        </div>

        <div className={`nav-links-container ${isMenuOpen ? 'active' : ''}`}>
          <a href="#Categories" className="nav-link" onClick={() => setIsMenuOpen(false)}>Categories</a>
          <a href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About Us</a>
          <a href="#WhyChooseUs" className="nav-link" onClick={() => setIsMenuOpen(false)}>Why Choose Us</a>
          <a href="#contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
