import React, { useState, useEffect } from 'react';
import './NavBar.css';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`premium-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-content">
        <div className="nav-brand">MacBook Pro</div>
        <div className="nav-links">
          <a href="#overview">Overview</a>
          <a href="#tech-specs">Tech Specs</a>
          <a href="#compare">Compare</a>
          <a href="#display">Display</a>
        </div>
        <div className="nav-cta">
          <button className="buy-btn">Buy</button>
        </div>
      </div>
    </nav>
  );
}
