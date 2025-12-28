import { useEffect, useRef, useState } from 'react';
import '../styles/Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [activeField, setActiveField] = useState(null);
  const [particleCount, setParticleCount] = useState(0);
  const [connectionActive, setConnectionActive] = useState(false);
  
  const contactRef = useRef(null);
  const formRef = useRef(null);
  const fieldRefs = useRef([]);
  const buttonRef = useRef(null);

  const socialLinks = [
  { platform: 'Email', handle: 'abel@example.com', icon: '✉️', color: '#EA4335', action: 'mailto:abelenun25@example.com' },
  { platform: 'GitHub', handle: 'github.com/abel', icon: '🐙', color: '#181717', action: 'https://github.com/AbelEnun' },
  { platform: 'LinkedIn', handle: 'linkedin.com/in/abel', icon: '💼', color: '#0A66C2', action: 'https://www.linkedin.com/in/AbelEnun' },
  { platform: 'Twitter', handle: '@abeldev', icon: '🐦', color: '#1DA1F2', action: 'https://twitter.com/abeldev' },
  { platform: 'CodePen', handle: 'codepen.io/abel', icon: '✒️', color: '#000000', action: 'https://codepen.io/abel' },
  { platform: 'Discord', handle: 'abel#1234', icon: '🎮', color: '#5865F2', action: 'https://discord.com' }
];


  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            
            // Create initial particles
            createQuantumParticles();
            
            // Start connection animation
            startConnectionAnimation();
            
            // Animate social links
            animateSocialLinks();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (contactRef.current) observer.observe(contactRef.current);

    // Mouse tracking for particle interaction
    const handleMouseMove = (e) => {
      if (contactRef.current) {
        const rect = contactRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        contactRef.current.style.setProperty('--mouse-x', `${x}%`);
        contactRef.current.style.setProperty('--mouse-y', `${y}%`);
        
        // Create trail particles on mouse move
        if (Math.random() > 0.7) {
          createTrailParticle(e.clientX, e.clientY);
        }
      }
    };

    // Touch interaction
    const handleTouchMove = (e) => {
      if (e.touches[0]) {
        const touch = e.touches[0];
        if (contactRef.current) {
          const rect = contactRef.current.getBoundingClientRect();
          const x = ((touch.clientX - rect.left) / rect.width) * 100;
          const y = ((touch.clientY - rect.top) / rect.height) * 100;
          
          contactRef.current.style.setProperty('--mouse-x', `${x}%`);
          contactRef.current.style.setProperty('--mouse-y', `${y}%`);
          
          // Create particles on touch move
          createTouchParticle(touch.clientX, touch.clientY);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    // Initialize quantum communication system
    initQuantumCommunication();

    return () => {
      if (contactRef.current) observer.unobserve(contactRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  const createQuantumParticles = () => {
    const particlesContainer = document.querySelector('.quantum-particles');
    if (!particlesContainer) return;

    // Clear existing particles
    particlesContainer.innerHTML = '';

    // Create quantum particles
    for (let i = 0; i < 100; i++) {
      const particle = document.createElement('div');
      particle.className = 'quantum-particle';
      particle.style.cssText = `
        --size: ${Math.random() * 2 + 1}px;
        --x: ${Math.random() * 100}%;
        --y: ${Math.random() * 100}%;
        --duration: ${Math.random() * 8 + 4}s;
        --delay: ${Math.random() * 3}s;
        --hue: ${Math.random() * 360};
      `;
      particlesContainer.appendChild(particle);
    }
  };

  const createTrailParticle = (x, y) => {
    const particlesContainer = document.querySelector('.quantum-particles');
    if (!particlesContainer) return;

    const particle = document.createElement('div');
    particle.className = 'trail-particle';
    particle.style.cssText = `
      left: ${x}px;
      top: ${y}px;
      --size: ${Math.random() * 3 + 1}px;
      --hue: ${Math.random() * 360};
    `;
    particlesContainer.appendChild(particle);
    
    setTimeout(() => {
      particle.remove();
    }, 1000);
    
    setParticleCount(prev => prev + 1);
  };

  const createTouchParticle = (x, y) => {
    const particlesContainer = document.querySelector('.quantum-particles');
    if (!particlesContainer) return;

    // Create burst of particles on touch
    for (let i = 0; i < 5; i++) {
      const particle = document.createElement('div');
      particle.className = 'touch-particle';
      particle.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        --size: ${Math.random() * 4 + 2}px;
        --hue: ${Math.random() * 360};
        --angle: ${Math.random() * 360}deg;
        --distance: ${Math.random() * 50 + 25}px;
      `;
      particlesContainer.appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, 1500);
    }
    
    setParticleCount(prev => prev + 5);
  };

  const startConnectionAnimation = () => {
    setConnectionActive(true);
    
    // Animate connection lines
    const connectionLines = document.querySelectorAll('.connection-line');
    connectionLines.forEach((line, index) => {
      setTimeout(() => {
        line.classList.add('active');
      }, index * 200);
    });
    
    // Create connection particles
    const interval = setInterval(() => {
      if (connectionActive) {
        createConnectionParticle();
      }
    }, 100);
    
    return () => clearInterval(interval);
  };

  const createConnectionParticle = () => {
    const connections = document.querySelector('.connection-grid');
    if (!connections) return;

    const particle = document.createElement('div');
    particle.className = 'connection-particle';
    particle.style.cssText = `
      --start-x: ${Math.random() * 100}%;
      --start-y: ${Math.random() * 100}%;
      --end-x: ${Math.random() * 100}%;
      --end-y: ${Math.random() * 100}%;
      --duration: ${Math.random() * 2 + 1}s;
      --hue: ${Math.random() * 360};
    `;
    connections.appendChild(particle);
    
    setTimeout(() => {
      particle.remove();
    }, 2000);
  };

  const animateSocialLinks = () => {
    const links = document.querySelectorAll('.social-link');
    links.forEach((link, index) => {
      setTimeout(() => {
        link.classList.add('revealed');
      }, index * 100);
    });
  };

  const initQuantumCommunication = () => {
    // Create quantum tunnel effect
    const tunnel = document.querySelector('.quantum-tunnel');
    if (tunnel) {
      setInterval(() => {
        const pulse = document.createElement('div');
        pulse.className = 'quantum-pulse';
        pulse.style.cssText = `
          --size: ${Math.random() * 100 + 50}px;
          --duration: ${Math.random() * 3 + 2}s;
          --hue: ${Math.random() * 360};
        `;
        tunnel.appendChild(pulse);
        
        setTimeout(() => {
          pulse.remove();
        }, 3000);
      }, 1000);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Create typing particles
    if (value.length > 0 && value.length % 3 === 0) {
      createTypingParticles(name);
    }
  };

  const createTypingParticles = (fieldName) => {
    const field = fieldRefs.current.find(ref => ref?.name === fieldName);
    if (!field) return;

    const rect = field.getBoundingClientRect();
    for (let i = 0; i < 3; i++) {
      createTrailParticle(
        rect.left + Math.random() * rect.width,
        rect.top + Math.random() * rect.height
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Create submission animation
    createSubmissionAnimation();
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      // Create success animation
      createSuccessAnimation();
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }, 2000);
  };

  const createSubmissionAnimation = () => {
    // Create form submission particles
    if (formRef.current) {
      const rect = formRef.current.getBoundingClientRect();
      for (let i = 0; i < 50; i++) {
        setTimeout(() => {
          createTrailParticle(
            rect.left + Math.random() * rect.width,
            rect.top + Math.random() * rect.height
          );
        }, i * 20);
      }
    }
    
    // Animate submit button
    if (buttonRef.current) {
      buttonRef.current.classList.add('submitting');
    }
  };

  const createSuccessAnimation = () => {
    // Create success particle explosion
    const container = contactRef.current;
    if (container) {
      const rect = container.getBoundingClientRect();
      for (let i = 0; i < 100; i++) {
        setTimeout(() => {
          createTrailParticle(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2
          );
        }, i * 10);
      }
    }
  };

  const handleSocialClick = (link, e) => {
    e.preventDefault();
    
    // Create click animation
    createSocialClickAnimation(link);
    
    // Simulate navigation
    setTimeout(() => {
      window.open(link.action, '_blank');
    }, 500);
  };

  const createSocialClickAnimation = (link) => {
    // Create platform-specific particle burst
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        createTrailParticle(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2
        );
      }, i * 15);
    }
    
    // Platform-specific color animation
    document.documentElement.style.setProperty('--pulse-color', link.color);
    document.documentElement.style.setProperty('--pulse-scale', '1.5');
    
    setTimeout(() => {
      document.documentElement.style.setProperty('--pulse-scale', '1');
    }, 500);
  };

  return (
    <section 
      id="contact" 
      className="contact-section" 
      ref={contactRef}
      data-particle-count={particleCount}
    >
      {/* Quantum Background Effects */}
      <div className="contact-background">
        <div className="quantum-field"></div>
        <div className="neural-network"></div>
        <div className="data-streams"></div>
        <div className="quantum-particles"></div>
        <div className="quantum-tunnel"></div>
        <div className="connection-grid"></div>
        <div className="holographic-interface"></div>
      </div>

      {/* Quantum Communication Nodes */}
      <div className="communication-nodes">
        {[...Array(8)].map((_, i) => (
          <div 
            key={i} 
            className="com-node"
            style={{
              '--delay': `${i * 0.3}s`,
              '--angle': `${i * 45}deg`,
              '--distance': '200px'
            }}
          >
            <div className="node-core"></div>
            <div className="node-ring"></div>
            <div className="node-particles">
              {[...Array(6)].map((_, j) => (
                <div key={j} className="node-particle"></div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Connection Lines */}
      <div className="connection-lines">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i} 
            className="connection-line"
            style={{
              '--angle': `${i * 30}deg`,
              '--length': '150px'
            }}
          ></div>
        ))}
      </div>

      <div className="contact-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-label">
            <span className="label-number">04</span>
            <span className="label-text">Let's Connect</span>
            <div className="label-line"></div>
          </div>
          <h2 className="section-title">
            <span className="title-text">Initiate</span>
            <span className="title-highlight" data-text="Quantum Communication">Quantum Communication</span>
          </h2>
          <div className="title-underline">
            <div className="underline-bar"></div>
            <div className="underline-glow"></div>
          </div>
          <p className="section-subtitle">
            Ready to collaborate on extraordinary projects? Let's bridge the digital divide together.
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Form */}
          <div className="contact-form-container">
            <div className="form-header">
              <div className="form-title">
                <h3>Transmission Interface</h3>
                <div className="form-status">
                  <div className={`status-indicator ${submitStatus ? 'active' : ''}`}>
                    <div className="status-dot"></div>
                    <div className="status-glow"></div>
                  </div>
                  <span className="status-text">
                    {submitStatus === 'success' ? 'Message Sent Successfully' : 'Ready to Transmit'}
                  </span>
                </div>
              </div>
              <div className="form-instructions">
                Fill the quantum fields below to initiate secure communication protocol
              </div>
            </div>

            <form 
              ref={formRef} 
              className="contact-form" 
              onSubmit={handleSubmit}
              data-submitting={isSubmitting}
            >
              <div className="form-grid">
                {/* Name Field */}
                <div 
                  className={`form-group ${activeField === 'name' ? 'active' : ''}`}
                  onFocus={() => setActiveField('name')}
                  onBlur={() => setActiveField(null)}
                >
                  <div className="field-label">
                    <span className="label-icon">👤</span>
                    <span className="label-text">Your Identity</span>
                    <div className="label-line"></div>
                  </div>
                  <div className="field-container">
                    <input
                      ref={el => fieldRefs.current[0] = el}
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="form-input"
                      required
                    />
                    <div className="field-effects">
                      <div className="field-glow"></div>
                      <div className="field-particles"></div>
                    </div>
                  </div>
                  <div className="field-helper">
                    <span className="helper-text">Required for identification</span>
                    <div className="field-progress">
                      <div 
                        className="progress-bar" 
                        style={{ '--progress': `${(formData.name.length / 50) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Email Field */}
                <div 
                  className={`form-group ${activeField === 'email' ? 'active' : ''}`}
                  onFocus={() => setActiveField('email')}
                  onBlur={() => setActiveField(null)}
                >
                  <div className="field-label">
                    <span className="label-icon">📧</span>
                    <span className="label-text">Quantum Address</span>
                    <div className="label-line"></div>
                  </div>
                  <div className="field-container">
                    <input
                      ref={el => fieldRefs.current[1] = el}
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@quantum.net"
                      className="form-input"
                      required
                    />
                    <div className="field-effects">
                      <div className="field-glow"></div>
                      <div className="field-particles"></div>
                    </div>
                  </div>
                  <div className="field-helper">
                    <span className="helper-text">Secure transmission channel</span>
                    <div className="validation-indicator">
                      {formData.email.includes('@') && (
                        <span className="valid-icon">✓</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Subject Field */}
                <div 
                  className={`form-group ${activeField === 'subject' ? 'active' : ''}`}
                  onFocus={() => setActiveField('subject')}
                  onBlur={() => setActiveField(null)}
                >
                  <div className="field-label">
                    <span className="label-icon">🎯</span>
                    <span className="label-text">Transmission Subject</span>
                    <div className="label-line"></div>
                  </div>
                  <div className="field-container">
                    <input
                      ref={el => fieldRefs.current[2] = el}
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Project collaboration / Opportunity"
                      className="form-input"
                      required
                    />
                    <div className="field-effects">
                      <div className="field-glow"></div>
                      <div className="field-particles"></div>
                    </div>
                  </div>
                  <div className="field-helper">
                    <span className="helper-text">Define communication purpose</span>
                    <span className="char-count">{formData.subject.length}/100</span>
                  </div>
                </div>

                {/* Message Field */}
                <div 
                  className={`form-group message-group ${activeField === 'message' ? 'active' : ''}`}
                  onFocus={() => setActiveField('message')}
                  onBlur={() => setActiveField(null)}
                >
                  <div className="field-label">
                    <span className="label-icon">💭</span>
                    <span className="label-text">Quantum Message</span>
                    <div className="label-line"></div>
                  </div>
                  <div className="field-container">
                    <textarea
                      ref={el => fieldRefs.current[3] = el}
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Describe your project, ideas, or questions in detail..."
                      className="form-textarea"
                      rows="6"
                      required
                    ></textarea>
                    <div className="field-effects">
                      <div className="field-glow"></div>
                      <div className="field-particles"></div>
                      <div className="textarea-resize"></div>
                    </div>
                  </div>
                  <div className="field-helper">
                    <div className="message-metrics">
                      <span className="metric">
                        <span className="metric-icon">📝</span>
                        <span className="metric-value">{formData.message.length}</span>
                        <span className="metric-label">characters</span>
                      </span>
                      <span className="metric">
                        <span className="metric-icon">⏱️</span>
                        <span className="metric-value">{Math.ceil(formData.message.length / 5)}</span>
                        <span className="metric-label">seconds read</span>
                      </span>
                    </div>
                    <span className="char-count">{formData.message.length}/2000</span>
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="form-actions">
                <div className="action-group">
                  <button
                    ref={buttonRef}
                    type="submit"
                    className="submit-btn"
                    disabled={isSubmitting}
                  >
                    <span className="btn-content">
                      <span className="btn-icon">
                        {isSubmitting ? '⏳' : '🚀'}
                      </span>
                      <span className="btn-text">
                        {isSubmitting ? 'Transmitting...' : 'Initiate Transmission'}
                      </span>
                      <span className="btn-arrow">→</span>
                    </span>
                    <div className="btn-effects">
                      <div className="btn-glow"></div>
                      <div className="btn-particles"></div>
                      <div className="btn-ripple"></div>
                    </div>
                    <div className="btn-progress">
                      <div className="progress-track"></div>
                    </div>
                  </button>

                  <button 
                    type="button" 
                    className="reset-btn"
                    onClick={() => setFormData({
                      name: '',
                      email: '',
                      subject: '',
                      message: ''
                    })}
                  >
                    <span className="reset-icon">🔄</span>
                    <span className="reset-text">Clear All Fields</span>
                  </button>
                </div>

                <div className="form-encryption">
                  <div className="encryption-status">
                    <div className="encryption-icon">🔒</div>
                    <div className="encryption-text">
                      <span className="status">Quantum Encrypted</span>
                      <span className="level">Level 256-bit</span>
                    </div>
                  </div>
                  <div className="encryption-animation">
                    <div className="encryption-wave"></div>
                    <div className="encryption-particles"></div>
                  </div>
                </div>
              </div>
            </form>

            {/* Transmission Status */}
            {submitStatus && (
              <div className="transmission-status">
                <div className="status-container">
                  <div className="status-icon">
                    {submitStatus === 'success' ? '✅' : '⚠️'}
                  </div>
                  <div className="status-message">
                    <h4>Transmission {submitStatus === 'success' ? 'Successful' : 'Failed'}</h4>
                    <p>
                      {submitStatus === 'success' 
                        ? 'Your message has been securely transmitted through the quantum network.'
                        : 'There was an issue with the transmission. Please try again.'
                      }
                    </p>
                  </div>
                  <button 
                    className="status-close"
                    onClick={() => setSubmitStatus(null)}
                  >
                    ✕
                  </button>
                </div>
                <div className="status-progress">
                  <div className="progress-fill"></div>
                </div>
              </div>
            )}
          </div>

          {/* Social Connections */}
          <div className="social-connections">
            <div className="connections-header">
              <h3>Quantum Network Nodes</h3>
              <div className="connections-stats">
                <div className="stat">
                  <span className="stat-icon">🌐</span>
                  <span className="stat-value">6</span>
                  <span className="stat-label">Active Channels</span>
                </div>
                <div className="stat">
                  <span className="stat-icon">⚡</span>
                  <span className="stat-value">{particleCount}</span>
                  <span className="stat-label">Quantum Particles</span>
                </div>
              </div>
            </div>

            <div className="social-grid">
  {socialLinks.map((link, index) => (
    <a
      key={link.platform}
      href={link.action}
      className="social-link"
      style={{ '--delay': `${index * 0.1}s` }}
      target={link.action.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      aria-label={link.platform}
    >
      <div className="social-card">
        <div
          className="card-background"
          style={{ '--color': link.color }}
        />

        <div className="card-content">
          <div className="platform-info">
            <div className="platform-icon">{link.icon}</div>
            <div className="platform-details">
              <h4 className="platform-name">{link.platform}</h4>
              <div className="platform-handle">{link.handle}</div>
            </div>
          </div>

          <div className="connection-status">
            <div className="status-indicator">
              <div className="status-dot"></div>
              <div className="status-pulse"></div>
            </div>
            <span className="status-text">Connected</span>
          </div>
        </div>

        <div className="card-effects">
          <div className="effect-glow" style={{ '--color': link.color }} />
          <div className="effect-particles">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="effect-particle" />
            ))}
          </div>
        </div>

        <div className="card-interaction">
          <span className="interaction-text">Click to Connect</span>
          <div className="interaction-arrow">↗</div>
        </div>
      </div>
    </a>
  ))}
</div>


            <div className="connections-footer">
              <div className="footer-note">
                <div className="note-icon">💡</div>
                <div className="note-text">
                  All connections are secured with quantum encryption. Response time: &lt;24 hours
                </div>
              </div>
              
              <div className="network-visualization">
                <div className="network-node"></div>
                <div className="network-lines">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="network-line"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Communication Feed */}
        <div className="communication-feed">
          <div className="feed-header">
            <h3>Live Quantum Feed</h3>
            <div className="feed-controls">
              <button className="feed-control active">📡 Live</button>
              <button className="feed-control">📊 Stats</button>
              <button className="feed-control">⚙️ Settings</button>
            </div>
          </div>
          
          <div className="feed-content">
            <div className="feed-messages">
              <div className="message incoming">
                <div className="message-icon">🌌</div>
                <div className="message-content">
                  <div className="message-header">
                    <span className="message-sender">Quantum Network</span>
                    <span className="message-time">Just now</span>
                  </div>
                  <div className="message-text">
                    Connection established. All systems operational.
                  </div>
                </div>
                <div className="message-status">
                  <div className="status-wave"></div>
                </div>
              </div>
              
              <div className="message outgoing">
                <div className="message-icon">🚀</div>
                <div className="message-content">
                  <div className="message-header">
                    <span className="message-sender">You</span>
                    <span className="message-time">2 min ago</span>
                  </div>
                  <div className="message-text">
                    Ready to collaborate on innovative projects.
                  </div>
                </div>
                <div className="message-status">
                  <div className="status-wave"></div>
                </div>
              </div>
            </div>
            
            <div className="feed-visualization">
              <div className="visualization-wave"></div>
              <div className="visualization-particles"></div>
              <div className="visualization-frequency">
                <div className="frequency-bar"></div>
                <div className="frequency-bar"></div>
                <div className="frequency-bar"></div>
                <div className="frequency-bar"></div>
                <div className="frequency-bar"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quantum Communication Terminal */}
      <div className="quantum-terminal">
        <div className="terminal-header">
          <div className="terminal-title">Quantum Communication Terminal</div>
          <div className="terminal-status">
            <div className="status-led"></div>
            <span className="status-text">Online</span>
          </div>
        </div>
        
        <div className="terminal-output">
          <div className="output-line">
            <span className="line-prefix">$</span>
            <span className="line-text">Initializing quantum communication protocol...</span>
          </div>
          <div className="output-line">
            <span className="line-prefix">$</span>
            <span className="line-text">Establishing secure connection...</span>
          </div>
          <div className="output-line">
            <span className="line-prefix">$</span>
            <span className="line-text blinking">Awaiting transmission...</span>
          </div>
        </div>
        
        <div className="terminal-input">
          <div className="input-prefix">&gt;</div>
          <div className="input-cursor">_</div>
        </div>
      </div>

      {/* Quantum Signature */}
      <div className="quantum-signature">
        <div className="signature-content">
          <div className="signature-name">Abel Enun</div>
          <div className="signature-title">Quantum Developer</div>
          <div className="signature-line"></div>
          <div className="signature-code">
            <code>
              {'> connect(abel.enun)'}<br />
              {'> initiate(collaboration)'}<br />
              {'> create(future)'}
            </code>
          </div>
        </div>
        <div className="signature-particles"></div>
      </div>
    </section>
  );
}

export default Contact;