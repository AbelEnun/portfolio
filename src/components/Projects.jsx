import { useEffect, useRef, useState } from 'react';
import '../styles/Projects.css';


function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const projectsRef = useRef(null);
  const cardRefs = useRef([]);
  const filterRefs = useRef([]);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'react', label: 'React' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'api', label: 'API' },
    { id: 'design', label: 'UI/UX' }
  ];

  const projects = [
    {
      id: 1,
      title: 'Portfolio Website',
      description: 'Personal portfolio built with React and modern CSS.',
      category: ['react', 'design'],
      tech: ['React', 'CSS3', 'Framer Motion', 'Three.js'],
      year: '2024',
      live: '#',
      code: '#',
      color: '#000000',
      image: '📱'
    },
    {
      id: 2,
      title: 'Flight Search App',
      description: 'AI-powered flight search system with API integration.',
      category: ['react', 'fullstack'],
      tech: ['React', 'Node.js', 'MongoDB', 'OpenAI API'],
      year: '2023',
      live: '#',
      code: '#',
      color: '#111111',
      image: '✈️'
    },
    {
      id: 3,
      title: 'Backend API',
      description: 'REST API built with Node.js and Express.',
      category: ['api', 'fullstack'],
      tech: ['Node.js', 'Express', 'JWT', 'PostgreSQL'],
      year: '2023',
      live: '#',
      code: '#',
      color: '#222222',
      image: '⚡'
    },
    {
      id: 4,
      title: 'E-Commerce Platform',
      description: 'Full-featured online store with payment processing.',
      category: ['react', 'fullstack'],
      tech: ['Next.js', 'Stripe', 'Redis', 'Docker'],
      year: '2024',
      live: '#',
      code: '#',
      color: '#333333',
      image: '🛒'
    },
    {
      id: 5,
      title: 'Real-time Chat',
      description: 'WebSocket-based chat application.',
      category: ['react', 'fullstack'],
      tech: ['Socket.io', 'React', 'MongoDB', 'Redis'],
      year: '2023',
      live: '#',
      code: '#',
      color: '#444444',
      image: '💬'
    },
    {
      id: 6,
      title: 'Data Visualization',
      description: 'Interactive dashboard with D3.js.',
      category: ['react', 'design'],
      tech: ['D3.js', 'React', 'Chart.js', 'WebGL'],
      year: '2024',
      live: '#',
      code: '#',
      color: '#555555',
      image: '📊'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            
            // Animate cards
            cardRefs.current.forEach((card, index) => {
              if (card) {
                setTimeout(() => {
                  card.classList.add('revealed');
                }, index * 150);
              }
            });

            // Animate filters
            filterRefs.current.forEach((filter, index) => {
              if (filter) {
                setTimeout(() => {
                  filter.classList.add('revealed');
                }, index * 100);
              }
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (projectsRef.current) observer.observe(projectsRef.current);

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      if (projectsRef.current) {
        const rect = projectsRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        projectsRef.current.style.setProperty('--mouse-x', `${x}%`);
        projectsRef.current.style.setProperty('--mouse-y', `${y}%`);
      }
    };

    const handleScroll = () => {
      const winScroll = window.pageYOffset;
      const section = projectsRef.current;
      if (section) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const progress = ((winScroll - sectionTop) / sectionHeight) * 100;
        setScrollProgress(Math.max(0, Math.min(100, progress)));
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // Create particles
    createParticles();

    return () => {
      if (projectsRef.current) observer.unobserve(projectsRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const createParticles = () => {
    const particlesContainer = document.querySelector('.particles-container');
    if (!particlesContainer) return;

    // Clear existing particles
    particlesContainer.innerHTML = '';

    // Create new particles
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.cssText = `
        --size: ${Math.random() * 3 + 1}px;
        --x: ${Math.random() * 100}%;
        --y: ${Math.random() * 100}%;
        --duration: ${Math.random() * 10 + 5}s;
        --delay: ${Math.random() * 2}s;
      `;
      particlesContainer.appendChild(particle);
    }
  };

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category.includes(activeFilter));

  const handleProjectHover = (index) => {
    setHoveredProject(index);
    
    // Create ripple effect
    if (cardRefs.current[index]) {
      const card = cardRefs.current[index];
      const ripple = document.createElement('div');
      ripple.className = 'ripple-effect';
      card.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 1000);
    }
  };

  const handleProjectClick = (project) => {
    // Create explosion effect
    const explosion = document.createElement('div');
    explosion.className = 'explosion-effect';
    explosion.style.left = `${mousePosition.x}px`;
    explosion.style.top = `${mousePosition.y}px`;
    document.body.appendChild(explosion);
    
    setTimeout(() => {
      explosion.remove();
    }, 1000);
    
    console.log('Project clicked:', project.title);
  };

  return (
    <section 
      id="projects" 
      className="projects-section" 
      ref={projectsRef}
      data-scroll={scrollProgress}
    >
      {/* Advanced Background Effects */}
      <div className="projects-background">
        <div className="matrix-grid"></div>
        <div className="holographic-lines"></div>
        <div className="particles-container"></div>
        <div className="scan-line"></div>
        <div className="magnetic-field"></div>
      </div>

      {/* Animated Corner Elements */}
      <div className="corner-decor corner-tl"></div>
      <div className="corner-decor corner-tr"></div>
      <div className="corner-decor corner-bl"></div>
      <div className="corner-decor corner-br"></div>

      <div className="projects-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-label">
            <span className="label-number">02</span>
            <span className="label-text">Featured Work</span>
            <div className="label-line"></div>
          </div>
          <h2 className="section-title">
            <span className="title-text">Innovative</span>
            <span className="title-highlight" data-text="Digital Solutions">Digital Solutions</span>
          </h2>
          <div className="title-underline">
            <div className="underline-bar"></div>
            <div className="underline-glow"></div>
          </div>
          <p className="section-subtitle">
            Showcasing projects that blend creativity with cutting-edge technology
          </p>
        </div>

        {/* Interactive Filters */}
        <div className="projects-filters">
          <div className="filters-container">
            {filters.map((filter, index) => (
              <button
                key={filter.id}
                ref={el => filterRefs.current[index] = el}
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
                data-text={filter.label}
              >
                <span className="filter-text">{filter.label}</span>
                <span className="filter-count">
                  {filter.id === 'all' 
                    ? projects.length 
                    : projects.filter(p => p.category.includes(filter.id)).length}
                </span>
                <span className="filter-dot"></span>
                <span className="filter-glow"></span>
              </button>
            ))}
          </div>
          <div className="filter-indicator">
            <div className="indicator-line"></div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              ref={el => cardRefs.current[index] = el}
              className="project-card"
              onMouseEnter={() => handleProjectHover(index)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => handleProjectClick(project)}
              data-category={project.category.join(' ')}
              style={{
                '--hover-index': hoveredProject === index ? 1 : 0,
                '--card-color': project.color,
                '--delay': `${index * 0.1}s`
              }}
            >
              {/* Card Background */}
              <div className="card-background">
                <div className="card-gradient"></div>
                <div className="card-noise"></div>
                <div className="card-grid"></div>
              </div>

              {/* Card Content */}
              <div className="card-content">
                {/* Project Image/Icon */}
                <div className="project-image">
                  <div className="image-wrapper">
                    <span className="project-emoji">{project.image}</span>
                    <div className="image-glow"></div>
                  </div>
                  <div className="image-badge">
                    <span className="badge-year">{project.year}</span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="project-info">
                  <div className="project-header">
                    <h3 className="project-title">{project.title}</h3>
                    <div className="project-categories">
                      {project.category.map(cat => (
                        <span key={cat} className="project-category">{cat}</span>
                      ))}
                    </div>
                  </div>
                  
                  <p className="project-description">{project.description}</p>
                  
                  {/* Tech Stack */}
                  <div className="project-tech">
                    {project.tech.map(tech => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>

                {/* Card Interactions */}
                <div className="card-interactions">
                  <div className="interaction-links">
                    <a href={project.live} className="link-btn live-demo">
                      <span className="link-icon">🌐</span>
                      <span className="link-text">Live Demo</span>
                    </a>
                    <a href={project.code} className="link-btn view-code">
                      <span className="link-icon">{'</>'}</span>
                      <span className="link-text">View Code</span>
                    </a>
                  </div>
                  
                  <div className="project-stats">
                    <div className="stat-item">
                      <span className="stat-icon">⭐</span>
                      <span className="stat-value">42</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-icon">👁️</span>
                      <span className="stat-value">128</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Effects */}
              <div className="card-effects">
                <div className="effect-hover"></div>
                <div className="effect-glow"></div>
                <div className="effect-border"></div>
                <div className="effect-particles">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="effect-particle"></div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Stats */}
        <div className="projects-stats">
          <div className="stats-card">
            <div className="stat-main">
              <div className="stat-number" data-value={projects.length}>0</div>
              <div className="stat-label">Total Projects</div>
            </div>
            <div className="stat-details">
              <div className="stat-item">
                <span className="stat-name">React</span>
                <div className="stat-bar">
                  <div 
                    className="stat-fill" 
                    style={{ '--percentage': '70%' }}
                  ></div>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-name">Full Stack</span>
                <div className="stat-bar">
                  <div 
                    className="stat-fill" 
                    style={{ '--percentage': '50%' }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <div className="cta-content">
              <h3 className="cta-title">Have a project in mind?</h3>
              <p className="cta-text">Let's build something amazing together</p>
              <a href="#contact" className="cta-button">
                <span className="button-text">Start a Project</span>
                <div className="button-arrow">↗</div>
                <div className="button-glow"></div>
              </a>
            </div>
            <div className="cta-ornament">
              <div className="ornament-dot"></div>
              <div className="ornament-line"></div>
              <div className="ornament-dot"></div>
            </div>
          </div>
        </div>

        {/* 3D Preview Panel */}
        <div className="preview-panel">
          <div className="preview-header">
            <h4 className="preview-title">3D Project Preview</h4>
            <div className="preview-controls">
              <button className="control-btn rotate">↻</button>
              <button className="control-btn zoom">+</button>
              <button className="control-btn reset">↺</button>
            </div>
          </div>
          <div className="preview-container">
            <div className="preview-scene">
              <div className="preview-cube">
                <div className="cube-face front">React</div>
                <div className="cube-face back">Node</div>
                <div className="cube-face right">CSS</div>
                <div className="cube-face left">JS</div>
                <div className="cube-face top">API</div>
                <div className="cube-face bottom">DB</div>
              </div>
              <div className="preview-glow"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Progress */}
      <div className="scroll-progress">
        <div className="progress-track"></div>
        <div 
          className="progress-bar" 
          style={{ '--progress': `${scrollProgress}%` }}
        ></div>
        <div className="progress-label">
          <span className="progress-text">SCROLL</span>
          <div className="progress-dot"></div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="floating-elements">
        <div className="floating-icon">⚡</div>
        <div className="floating-icon">🎨</div>
        <div className="floating-icon">💻</div>
        <div className="floating-icon">🚀</div>
      </div>
    </section>
  );
}

export default Projects;