import React from 'react';

export default function Footer() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
            ASHIK<span>.DEV</span>
          </a>
          <p>Building scalable enterprise systems with robust architectures.</p>
        </div>

        <ul className="footer-links">
          <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a></li>
          <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a></li>
          <li><a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}>Skills</a></li>
          <li><a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>Projects</a></li>
          <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a></li>
        </ul>

        <div className="footer-copy">
          &copy; {new Date().getFullYear()} Mohammed Ashik Ibrahim. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
