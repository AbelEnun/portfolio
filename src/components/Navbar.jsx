import { useState, useEffect, useRef } from 'react';
import '../styles/Navbar.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const logoRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['about', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }

      // Update scroll progress
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolledPercent = (winScroll / height) * 100;
      const progressBar = document.querySelector('.progress-bar');
      if (progressBar) {
        progressBar.style.width = scrolledPercent + "%";
      }
    };

    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
      
      // Create trailing particles
      if (Math.random() > 0.7 && navRef.current) {
        createParticle(e.clientX, e.clientY);
      }
    };

    const createParticle = (x, y) => {
      const particle = document.createElement('div');
      particle.className = 'cursor-particle';
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      document.body.appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, 1000);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    // Logo animation on load
    setTimeout(() => {
      if (logoRef.current) {
        logoRef.current.classList.add('animated');
      }
    }, 500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (sectionId, e) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <>
      {/* Animated Background */}
      <div className="navbar-bg"></div>
      
      {/* Floating Particles */}
      <div className="floating-particles">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="particle" style={{
            '--i': i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.2}s`
          }}></div>
        ))}
      </div>

      <header className={`navbar ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <div className="navbar-container">
          {/* Logo moved to the right */}
          <div className="logo-container" ref={logoRef}>
            <h2 className="logo" data-text="Abel Enun">
              <span className="logo-text">Abel Enun</span>
              <span className="logo-highlight"></span>
              <span className="logo-glow"></span>
            </h2>
            <div className="logo-subtitle">Full Stack Developer</div>
          </div>

          {/* Navigation moved to the left */}
          <nav className="nav-desktop" ref={navRef}>
            <div className="nav-indicator" style={{ 
              transform: `translateX(${navItems.findIndex(item => item.id === activeSection) * 120}px)`
            }}></div>
            
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(item.id, e)}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                data-index={index}
                data-text={item.label}
              >
                <span className="nav-number">0{index + 1}</span>
                <span className="nav-label">{item.label}</span>
                <span className="nav-hover-bg"></span>
                <span className="nav-ripple"></span>
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="menu-box">
              <span className="menu-line"></span>
              <span className="menu-line"></span>
              <span className="menu-line"></span>
            </div>
          </button>

          {/* Mobile Navigation */}
          <div className={`nav-mobile ${menuOpen ? 'open' : ''}`}>
            <div className="mobile-nav-bg"></div>
            <div className="mobile-nav-content">
              {navItems.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(item.id, e)}
                  className={`nav-link-mobile ${activeSection === item.id ? 'active' : ''}`}
                  style={{ '--delay': `${index * 0.1}s` }}
                >
                  <span className="mobile-nav-number">0{index + 1}</span>
                  <span className="mobile-nav-label">{item.label}</span>
                  <span className="mobile-nav-line"></span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Scroll Progress */}
        <div className="scroll-progress">
          <div className="progress-bar">
            <div className="progress-glow"></div>
          </div>
        </div>
      </header>

      {/* Custom Cursor Effect */}
      <div 
        className="custom-cursor"
        style={{
          left: `${cursorPosition.x}px`,
          top: `${cursorPosition.y}px`
        }}
      ></div>
    </>
  );
}

export default Navbar;