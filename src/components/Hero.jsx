import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  const titles = ["Software Developer", ".NET Full Stack Developer"];
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const fullTitle = titles[titleIndex];
      if (!isDeleting) {
        // Typing
        setCurrentText(fullTitle.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullTitle) {
          // Pause before deleting
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        // Deleting
        setCurrentText(fullTitle.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
          setTypingSpeed(500);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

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
    <section id="home" className="section hero-section">
      <div className="glow-bg glow-primary"></div>
      <div className="glow-bg glow-secondary"></div>

      <div className="container hero-container grid-2">
        <div className="hero-content animate-fade-in">
          <div className="hero-greeting">Hello, I'm</div>
          <h1 className="hero-name">Mohammed Ashik Ibrahim</h1>
          <h2 className="hero-title">
            I build things as a <span className="typing-text">{currentText}</span>
            <span className="typing-cursor">|</span>
          </h2>
          <p className="hero-description">
            A results-driven developer with **2.8 years** of experience designing, building, and maintaining robust enterprise web applications, accounting systems, and API ecosystems using **.NET Core**, **C#**, **SQL Server**, and **ReactJS**.
          </p>

          <div className="hero-actions">
            <button onClick={() => scrollToSection('projects')} className="btn btn-primary">
              View My Work <ArrowRight size={18} />
            </button>
            <button onClick={() => scrollToSection('contact')} className="btn btn-secondary">
              Contact Me
            </button>
          </div>

          <div className="hero-socials">
            <a href="mailto:ashikibrahim974@gmail.com" className="social-icon-btn" title="Email Me">
              <Mail size={20} />
            </a>
            <a href="tel:+917010493172" className="social-icon-btn" title="Call Me">
              <Phone size={20} />
            </a>
            <a href="https://www.linkedin.com/in/mohammed-ashik-ibrahim-8a0a02172" target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="LinkedIn Profile">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/Mohammed-Ashik-Ibrahim" target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="GitHub Profile">
              <Github size={20} />
            </a>
          </div>
        </div>

        <div className="hero-stats animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="glass-card stat-card">
            <div className="stat-value">2.8+</div>
            <div className="stat-label">Years of Experience</div>
            <p className="stat-desc">Developing web applications in Agile/Scrum teams.</p>
          </div>

          <div className="glass-card stat-card">
            <div className="stat-value">2+</div>
            <div className="stat-label">Enterprise Apps</div>
            <p className="stat-desc">Accounting Platforms & Ticket Management workflows.</p>
          </div>

          <div className="glass-card stat-card">
            <div className="stat-value">.NET & React</div>
            <div className="stat-label">Core Tech Stack</div>
            <p className="stat-desc">Combining high-performance APIs with responsive frontend interfaces.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
