import React, { useState } from 'react';
import './Navbar.css';
import { Menu, X } from 'lucide-react';
import { useSiteContext } from '../../context/SiteContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { content, setAdmissionModalOpen } = useSiteContext();

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="navbar-logo">
          {/* Using a placeholder since we don't have the real logo image */}
          <div className="logo-icon">
            <span className="logo-text-v">V</span>
          </div>
          <div className="logo-text">
            <h2>{content.brandName}</h2>
            <p>{content.brandSubtitle}</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          <a href="#about" className="nav-link">About</a>
          <a href="#programs" className="nav-link">Programs</a>
          <a href="#facilities" className="nav-link">Facilities</a>
          <button className="nav-link" style={{background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit', padding: 0}} onClick={() => setAdmissionModalOpen(true)}>Admissions</button>
          <a href="#contact" className="nav-link">Contact</a>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu">
          <a href="#about" className="mobile-link" onClick={() => setIsOpen(false)}>About</a>
          <a href="#programs" className="mobile-link" onClick={() => setIsOpen(false)}>Programs</a>
          <a href="#facilities" className="mobile-link" onClick={() => setIsOpen(false)}>Facilities</a>
          <button className="mobile-link" style={{background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left', fontFamily: 'inherit', fontSize: 'inherit'}} onClick={() => { setIsOpen(false); setAdmissionModalOpen(true); }}>Admissions</button>
          <a href="#contact" className="mobile-link" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
