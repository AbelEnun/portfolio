import { useEffect, useRef, useState } from 'react';
import '../styles/Footer.css';

function Footer() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [time, setTime] = useState(new Date());
  const [particleCount, setParticleCount] = useState(0);
  const footerRef = useRef(null);

  // Time update effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Scroll progress effect
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress = (currentScroll / totalScroll) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Create background particles
  useEffect(() => {
    const createParticles = () => {
      const particlesContainer = footerRef.current?.querySelector('.footer-particles');
      if (!particlesContainer) return;

      particlesContainer.innerHTML = '';
      const particles = [];

      for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'footer-particle';
        particle.style.cssText = `
          --size: ${Math.random() * 2 + 1}px;
          --x: ${Math.random() * 100}%;
          --y: ${Math.random() * 100}%;
          --duration: ${Math.random() * 8 + 4}s;
          --delay: ${Math.random() * 3}s;
          --hue: ${180 + Math.random() * 60};
        `;
        particlesContainer.appendChild(particle);
        particles.push(particle);
      }

      setParticleCount(particles.length);
    };

    createParticles();

    // Interactive particles on mouse move
    const handleMouseMove = (e) => {
      if (footerRef.current) {
        const rect = footerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        footerRef.current.style.setProperty('--mouse-x', `${x}%`);
        footerRef.current.style.setProperty('--mouse-y', `${y}%`);

        // Create trail particles
        if (Math.random() > 0.8) {
          createTrailParticle(e.clientX, e.clientY);
        }
      }
    };

    const createTrailParticle = (x, y) => {
      const particlesContainer = footerRef.current?.querySelector('.footer-particles');
      if (!particlesContainer) return;

      const particle = document.createElement('div');
      particle.className = 'trail-particle';
      particle.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        --size: ${Math.random() * 2 + 1}px;
        --hue: ${180 + Math.random() * 60};
      `;
      particlesContainer.appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const socialLinks = [
    { name: 'GitHub', icon: '🐙', url: 'https://github.com/AbelEnun' },
    { name: 'LinkedIn', icon: '💼', url: 'http://www.linkedin.com/in/AbelEnun' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/abeldev' },
    { name: 'Email', icon: '✉️', url: 'mailto:abelenun25@gmail.com' }
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer 
      className="footer" 
      ref={footerRef}
      data-scroll-progress={scrollProgress.toFixed(1)}
    >
      {/* Background Effects */}
      <div className="footer-background">
        <div className="footer-grid"></div>
        <div className="footer-particles"></div>
        <div className="footer-glow"></div>
        <div className="footer-waves"></div>
      </div>

      {/* Quantum Circuit */}
      <div className="quantum-circuit">
        {[...Array(8)].map((_, i) => (
          <div 
            key={i} 
            className="circuit-node"
            style={{
              '--delay': `${i * 0.2}s`,
              '--x': `${(i + 1) * 12.5}%`
            }}
          >
            <div className="node-core"></div>
            <div className="node-ring"></div>
          </div>
        ))}
        <div className="circuit-lines"></div>
      </div>

      {/* Main Content */}
      <div className="footer-content">
        {/* Top Section */}
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand-logo">
              <div className="logo-orb">
                <div className="orb-core"></div>
                <div className="orb-ring"></div>
                <div className="orb-glow"></div>
              </div>
              <div className="brand-name">
                <span className="name-text">ABEL</span>
                <span className="name-subtitle">Quantum Developer</span>
              </div>
            </div>
            <p className="brand-tagline">
              Building the future with quantum precision
            </p>
          </div>

          <div className="footer-stats">
            <div className="stat">
              <div className="stat-icon">🌌</div>
              <div className="stat-content">
                <div className="stat-value">{particleCount}</div>
                <div className="stat-label">Active Particles</div>
              </div>
            </div>
            <div className="stat">
              <div className="stat-icon">⏱️</div>
              <div className="stat-content">
                <div className="stat-value">{formatTime(time)}</div>
                <div className="stat-label">System Time</div>
              </div>
            </div>
            <div className="stat">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <div className="stat-value">{scrollProgress.toFixed(1)}%</div>
                <div className="stat-label">Scroll Progress</div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section */}
        <div className="footer-middle">
          <div className="footer-links">
            <div className="links-section">
              <h3 className="section-title">Navigation</h3>
              <ul className="links-list">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="link-item">
                      <span className="link-icon">→</span>
                      <span className="link-text">{link.name}</span>
                      <div className="link-glow"></div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="links-section">
              <h3 className="section-title">Connect</h3>
              <ul className="links-list">
                {socialLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.url} 
                      className="link-item"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="link-icon">{link.icon}</span>
                      <span className="link-text">{link.name}</span>
                      <div className="link-glow"></div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="links-section">
              <h3 className="section-title">Quantum Status</h3>
              <div className="status-indicators">
                <div className="status-indicator">
                  <div className="indicator-dot online"></div>
                  <span className="indicator-text">System Online</span>
                </div>
                <div className="status-indicator">
                  <div className="indicator-dot secure"></div>
                  <span className="indicator-text">256-bit Encryption</span>
                </div>
                <div className="status-indicator">
                  <div className="indicator-dot active"></div>
                  <span className="indicator-text">Ready to Collaborate</span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-newsletter">
            <h3 className="newsletter-title">Quantum Updates</h3>
            <p className="newsletter-text">
              Subscribe for the latest in quantum development and tech innovations.
            </p>
            <form className="newsletter-form">
              <div className="form-group">
                <input
                  type="email"
                  placeholder="your.email@quantum.dev"
                  className="form-input"
                />
                <div className="input-glow"></div>
              </div>
              <button type="submit" className="subscribe-btn">
                <span className="btn-text">Subscribe</span>
                <span className="btn-icon">→</span>
                <div className="btn-glow"></div>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="copyright">
            <div className="copyright-content">
              <span className="copyright-icon">©</span>
              <span className="copyright-text">
                {new Date().getFullYear()} Abel Enun. All quantum rights reserved.
              </span>
              <div className="copyright-glow"></div>
            </div>
            <div className="copyright-meta">
              <span className="meta-item">
                <span className="meta-icon">📅</span>
                <span className="meta-text">{formatDate(time)}</span>
              </span>
              <span className="meta-item">
                <span className="meta-icon">🌐</span>
                <span className="meta-text">UTC+0</span>
              </span>
            </div>
          </div>

          <div className="footer-legal">
            <a href="#" className="legal-link">Privacy Policy</a>
            <span className="separator">•</span>
            <a href="#" className="legal-link">Terms of Service</a>
            <span className="separator">•</span>
            <a href="#" className="legal-link">Cookie Policy</a>
          </div>

          {/* Scroll Progress Bar */}
          <div className="scroll-progress">
            <div className="progress-track">
              <div 
                className="progress-fill" 
                style={{ '--progress': `${scrollProgress}%` }}
              >
                <div className="progress-glow"></div>
              </div>
            </div>
            <div className="progress-label">
              <span className="label-text">Quantum Interface</span>
              <span className="label-value">{scrollProgress.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Terminal Footer */}
      <div className="footer-terminal">
        <div className="terminal-line">
          <span className="line-prefix">$</span>
          <span className="line-text">System status: <span className="status-online">Online</span></span>
        </div>
        <div className="terminal-line">
          <span className="line-prefix">$</span>
          <span className="line-text">Last updated: {formatTime(time)} UTC</span>
        </div>
        <div className="terminal-line">
          <span className="line-prefix">$</span>
          <span className="line-text blinking">Quantum connection established...</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;