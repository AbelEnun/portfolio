import { useEffect, useRef, useState } from 'react';
import '../styles/Skills.css';


function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [particleCount, setParticleCount] = useState(0);
  const skillsRef = useRef(null);
  const skillRefs = useRef([]);
  const categoryRefs = useRef([]);

  const categories = [
    { id: 'all', label: 'All Skills', icon: '⚡', count: 16 },
    { id: 'frontend', label: 'Frontend', icon: '🎨', count: 8 },
    { id: 'backend', label: 'Backend', icon: '⚙️', count: 5 },
    { id: 'tools', label: 'Tools', icon: '🛠️', count: 6 },
    { id: 'soft', label: 'Soft Skills', icon: '🧠', count: 7 }
  ];

  const skills = [
    // Frontend
    { id: 1, name: 'React', level: 95, category: 'frontend', icon: '⚛️', color: '#61DAFB', years: 3 },
    { id: 2, name: 'JavaScript', level: 90, category: 'frontend', icon: '📜', color: '#F7DF1E', years: 4 },
    { id: 3, name: 'Flutter', level: 85, category: 'frontend', icon: '📘', color: '#3178C6', years: 2 },
    { id: 4, name: 'Next.js', level: 80, category: 'frontend', icon: '⏭️', color: '#000000', years: 2 },
    { id: 5, name: 'HTML/CSS', level: 95, category: 'frontend', icon: '🎨', color: '#E34F26', years: 4 },
    { id: 6, name: 'Tailwind CSS', level: 85, category: 'frontend', icon: '🌊', color: '#06B6D4', years: 2 },
    { id: 7, name: 'Framer Motion', level: 75, category: 'frontend', icon: '🎬', color: '#0055FF', years: 1 },
    { id: 8, name: 'Three.js', level: 60, category: 'frontend', icon: '🔮', color: '#000000', years: 1 },

    // Backend
    { id: 9, name: 'Spring boot', level: 85, category: 'backend', icon: '🟢', color: '#339933', years: 3 },
    { id: 10, name: 'Java', level: 80, category: 'backend', icon: '🚂', color: '#000000', years: 3 },
    { id: 11, name: 'MongoDB', level: 75, category: 'backend', icon: '🍃', color: '#47A248', years: 2 },
    { id: 12, name: 'PostgreSQL', level: 70, category: 'backend', icon: '🐘', color: '#336791', years: 2 },
    { id: 13, name: 'REST APIs', level: 85, category: 'backend', icon: '🔗', color: '#FF6B6B', years: 3 },

    // Tools
    { id: 14, name: 'Git & GitHub', level: 90, category: 'tools', icon: '🐙', color: '#F05032', years: 4 },
    { id: 15, name: 'Docker', level: 65, category: 'tools', icon: '🐳', color: '#2496ED', years: 1 },
    { id: 16, name: 'AWS Basics', level: 60, category: 'tools', icon: '☁️', color: '#FF9900', years: 1 },
    { id: 17, name: 'VSCode', level: 95, category: 'tools', icon: '💻', color: '#007ACC', years: 4 },
    { id: 18, name: 'Figma', level: 75, category: 'tools', icon: '🎨', color: '#F24E1E', years: 2 },
    { id: 19, name: 'Webpack', level: 70, category: 'tools', icon: '📦', color: '#8DD6F9', years: 2 },

    // Soft Skills
    { id: 20, name: 'Problem Solving', level: 90, category: 'soft', icon: '🧩', color: '#9B59B6', years: 5 },
    { id: 21, name: 'Team Collaboration', level: 85, category: 'soft', icon: '🤝', color: '#3498DB', years: 4 },
    { id: 22, name: 'Communication', level: 80, category: 'soft', icon: '💬', color: '#2ECC71', years: 4 },
    { id: 23, name: 'Adaptability', level: 95, category: 'soft', icon: '🔄', color: '#F39C12', years: 5 },
    { id: 24, name: 'Time Management', level: 85, category: 'soft', icon: '⏰', color: '#E74C3C', years: 4 },
    { id: 25, name: 'Creativity', level: 90, category: 'soft', icon: '🎭', color: '#1ABC9C', years: 5 },
    { id: 26, name: 'Continuous Learning', level: 100, category: 'soft', icon: '📚', color: '#34495E', years: 5 }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            
            // Animate categories
            categoryRefs.current.forEach((cat, index) => {
              if (cat) {
                setTimeout(() => {
                  cat.classList.add('revealed');
                }, index * 100);
              }
            });

            // Animate skills
            skillRefs.current.forEach((skill, index) => {
              if (skill) {
                setTimeout(() => {
                  skill.classList.add('revealed');
                  
                  // Animate progress bars
                  const progressBar = skill.querySelector('.skill-progress');
                  if (progressBar) {
                    setTimeout(() => {
                      progressBar.classList.add('animate');
                    }, index * 50);
                  }
                }, index * 30);
              }
            });

            // Create particle system
            createParticles();
            
            // Start skill level animations
            animateSkillLevels();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (skillsRef.current) observer.observe(skillsRef.current);

    // Mouse move effect for skills
    const handleMouseMove = (e) => {
      if (skillsRef.current) {
        const rect = skillsRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        skillsRef.current.style.setProperty('--mouse-x', `${x}%`);
        skillsRef.current.style.setProperty('--mouse-y', `${y}%`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      if (skillsRef.current) observer.unobserve(skillsRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const createParticles = () => {
    const particlesContainer = document.querySelector('.skill-particles');
    if (!particlesContainer) return;

    // Clear existing particles
    particlesContainer.innerHTML = '';

    // Create new particles
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'skill-particle';
      particle.style.cssText = `
        --size: ${Math.random() * 3 + 1}px;
        --x: ${Math.random() * 100}%;
        --y: ${Math.random() * 100}%;
        --duration: ${Math.random() * 5 + 3}s;
        --delay: ${Math.random() * 2}s;
        --color: ${getRandomColor()};
      `;
      particlesContainer.appendChild(particle);
    }
  };

  const getRandomColor = () => {
    const colors = ['#61DAFB', '#F7DF1E', '#3178C6', '#06B6D4', '#339933', '#FF6B6B', '#9B59B6', '#1ABC9C'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const animateSkillLevels = () => {
    skillRefs.current.forEach((skill) => {
      if (skill) {
        const level = skill.getAttribute('data-level');
        const counter = skill.querySelector('.skill-level-number');
        
        if (counter) {
          let start = 0;
          const end = parseInt(level);
          const duration = 2000;
          const increment = end / (duration / 16);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              start = end;
              clearInterval(timer);
            }
            counter.textContent = Math.floor(start) + '%';
          }, 16);
        }
      }
    });
  };

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  const handleSkillHover = (skill) => {
    setHoveredSkill(skill.id);
    
    // Create particle burst
    createSkillParticles(skill);
    
    // Update global particle count
    setParticleCount(prev => prev + 5);
  };

  const createSkillParticles = (skill) => {
    const particlesContainer = document.querySelector('.skill-particles');
    if (!particlesContainer) return;

    for (let i = 0; i < 10; i++) {
      const particle = document.createElement('div');
      particle.className = 'skill-burst-particle';
      particle.style.cssText = `
        --size: ${Math.random() * 4 + 2}px;
        --color: ${skill.color};
        --angle: ${Math.random() * 360}deg;
        --distance: ${Math.random() * 100 + 50}px;
      `;
      particlesContainer.appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, 1000);
    }
  };

  const getSkillLevelLabel = (level) => {
    if (level >= 90) return 'Expert';
    if (level >= 80) return 'Advanced';
    if (level >= 70) return 'Intermediate';
    if (level >= 60) return 'Proficient';
    return 'Learning';
  };

  const getSkillGradient = (color) => {
    return `linear-gradient(135deg, ${color}, ${color}80)`;
  };

  return (
    <section 
      id="skills" 
      className="skills-section" 
      ref={skillsRef}
      data-particle-count={particleCount}
    >
      {/* Background Effects */}
      <div className="skills-background">
        <div className="circuit-grid"></div>
        <div className="data-streams"></div>
        <div className="skill-particles"></div>
        <div className="energy-waves"></div>
        <div className="holographic-overlay"></div>
      </div>

      {/* Animated Nodes */}
      <div className="skill-nodes">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i} 
            className="skill-node"
            style={{
              '--delay': `${i * 0.5}s`,
              '--x': `${Math.random() * 100}%`,
              '--y': `${Math.random() * 100}%`
            }}
          >
            <div className="node-core"></div>
            <div className="node-glow"></div>
            <div className="node-connection"></div>
          </div>
        ))}
      </div>

      <div className="skills-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-label">
            <span className="label-number">03</span>
            <span className="label-text">Technical Arsenal</span>
            <div className="label-line"></div>
          </div>
          <h2 className="section-title">
            <span className="title-text">Mastering the</span>
            <span className="title-highlight" data-text="Digital Craft">Digital Craft</span>
          </h2>
          <div className="title-underline">
            <div className="underline-bar"></div>
            <div className="underline-glow"></div>
          </div>
          <p className="section-subtitle">
            A comprehensive collection of technologies and methodologies I've mastered over years of development
          </p>
        </div>

        {/* Skill Categories */}
        <div className="skill-categories">
          <div className="categories-container">
            {categories.map((category, index) => (
              <button
                key={category.id}
                ref={el => categoryRefs.current[index] = el}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
                data-count={category.count}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-text">{category.label}</span>
                <span className="category-count">{category.count}</span>
                <span className="category-glow"></span>
                <span className="category-ripple"></span>
              </button>
            ))}
          </div>
          <div className="category-indicator">
            <div className="indicator-dot"></div>
            <div className="indicator-trail"></div>
          </div>
        </div>

        {/* Skills Visualization */}
        <div className="skills-visualization">
          {/* Skill Graph */}
          <div className="skill-graph">
            <div className="graph-grid"></div>
            <div className="graph-axes"></div>
            <div className="graph-dots">
              {skills.slice(0, 8).map((skill, index) => (
                <div 
                  key={skill.id}
                  className="graph-dot"
                  style={{
                    '--x': `${index * (100/7)}%`,
                    '--y': `${100 - skill.level}%`,
                    '--color': skill.color
                  }}
                >
                  <div className="dot-core"></div>
                  <div className="dot-pulse"></div>
                </div>
              ))}
            </div>
            <div className="graph-line"></div>
          </div>

          {/* Skills Grid */}
          <div className="skills-grid">
            {filteredSkills.map((skill, index) => (
              <div
                key={skill.id}
                ref={el => skillRefs.current[index] = el}
                className="skill-card"
                onMouseEnter={() => handleSkillHover(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                data-level={skill.level}
                data-category={skill.category}
                style={{
                  '--skill-color': skill.color,
                  '--skill-gradient': getSkillGradient(skill.color),
                  '--delay': `${index * 0.05}s`
                }}
              >
                {/* Card Background */}
                <div className="skill-card-bg">
                  <div className="skill-card-gradient"></div>
                  <div className="skill-card-pattern"></div>
                  <div className="skill-card-glow"></div>
                </div>

                {/* Skill Icon */}
                <div className="skill-icon-wrapper">
                  <div className="skill-icon" style={{ color: skill.color }}>
                    {skill.icon}
                  </div>
                  <div className="skill-icon-orb"></div>
                  <div className="skill-icon-particles">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="skill-icon-particle"></div>
                    ))}
                  </div>
                </div>

                {/* Skill Info */}
                <div className="skill-info">
                  <div className="skill-header">
                    <h3 className="skill-name">{skill.name}</h3>
                    <div className="skill-meta">
                      <span className="skill-years">{skill.years} years</span>
                      <span className="skill-level-label">{getSkillLevelLabel(skill.level)}</span>
                    </div>
                  </div>

                  {/* Skill Progress */}
                  <div className="skill-progress-container">
                    <div className="skill-progress-labels">
                      <span className="skill-level-text">Proficiency</span>
                      <span className="skill-level-number">0%</span>
                    </div>
                    <div className="skill-progress-track">
                      <div 
                        className="skill-progress-fill"
                        style={{ '--progress': `${skill.level}%` }}
                      >
                        <div className="progress-glow"></div>
                        <div className="progress-particles">
                          {[...Array(5)].map((_, i) => (
                            <div key={i} className="progress-particle"></div>
                          ))}
                        </div>
                      </div>
                      <div className="skill-progress-markers">
                        {[0, 25, 50, 75, 100].map((marker) => (
                          <div 
                            key={marker} 
                            className={`progress-marker ${skill.level >= marker ? 'active' : ''}`}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Skill Tags */}
                  <div className="skill-tags">
                    <span className="skill-tag category">{skill.category}</span>
                    <span className="skill-tag experience">Level {Math.floor(skill.level / 20) + 1}</span>
                    <span className="skill-tag projects">+{Math.floor(skill.years * 3)} projects</span>
                  </div>
                </div>

                {/* Skill Hover Effects */}
                <div className="skill-hover-effects">
                  <div className="hover-glow"></div>
                  <div className="hover-ripple"></div>
                  <div className="hover-sparkles">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="sparkle"></div>
                    ))}
                  </div>
                </div>

                {/* Skill Connection Lines */}
                <div className="skill-connections">
                  {skill.category === 'frontend' && (
                    <div className="connection connection-react"></div>
                  )}
                  {skill.category === 'backend' && (
                    <div className="connection connection-node"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Metrics */}
        <div className="skill-metrics">
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-icon">⚡</div>
              <div className="metric-content">
                <div className="metric-value">{skills.length}</div>
                <div className="metric-label">Total Skills</div>
              </div>
              <div className="metric-progress">
                <div className="metric-progress-bar"></div>
              </div>
            </div>
            
            <div className="metric-card">
              <div className="metric-icon">📊</div>
              <div className="metric-content">
                <div className="metric-value">
                  {Math.floor(skills.reduce((acc, skill) => acc + skill.level, 0) / skills.length)}%
                </div>
                <div className="metric-label">Average Proficiency</div>
              </div>
              <div className="metric-progress">
                <div className="metric-progress-bar"></div>
              </div>
            </div>
            
            <div className="metric-card">
              <div className="metric-icon">🎯</div>
              <div className="metric-content">
                <div className="metric-value">
                  {Math.floor(skills.reduce((acc, skill) => acc + skill.years, 0) / skills.length)}
                </div>
                <div className="metric-label">Avg. Experience</div>
              </div>
              <div className="metric-progress">
                <div className="metric-progress-bar"></div>
              </div>
            </div>
            
            <div className="metric-card">
              <div className="metric-icon">🚀</div>
              <div className="metric-content">
                <div className="metric-value">
                  {skills.filter(s => s.level >= 80).length}
                </div>
                <div className="metric-label">Advanced Skills</div>
              </div>
              <div className="metric-progress">
                <div className="metric-progress-bar"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Path */}
        <div className="learning-path">
          <div className="path-header">
            <h3 className="path-title">Continuous Learning Journey</h3>
            <div className="path-progress">
              <div className="path-progress-bar">
                <div className="path-progress-fill"></div>
              </div>
              <div className="path-progress-label">Always Learning</div>
            </div>
          </div>
          
          <div className="path-timeline">
            <div className="timeline-track"></div>
            <div className="timeline-items">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-year">Now</div>
                  <div className="timeline-skill">Mastering Advanced React</div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-year">Next</div>
                  <div className="timeline-skill">Exploring Web3 & Blockchain</div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-year">Future</div>
                  <div className="timeline-skill">Machine Learning Integration</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skill Comparison */}
        <div className="skill-comparison">
          <div className="comparison-header">
            <h3 className="comparison-title">Skill Progression</h3>
            <div className="comparison-filters">
              <button className="comparison-filter active">Yearly</button>
              <button className="comparison-filter">Category</button>
              <button className="comparison-filter">Level</button>
            </div>
          </div>
          
          <div className="comparison-chart">
            <div className="chart-bars">
              {['Frontend', 'Backend', 'Tools', 'Soft'].map((category, index) => (
                <div key={category} className="chart-bar-container">
                  <div 
                    className="chart-bar"
                    style={{ 
                      '--height': `${skills.filter(s => s.category === category.toLowerCase()).reduce((a, s) => a + s.level, 0) / skills.filter(s => s.category === category.toLowerCase()).length}%`,
                      '--delay': `${index * 0.2}s`
                    }}
                  >
                    <div className="bar-fill"></div>
                    <div className="bar-glow"></div>
                  </div>
                  <div className="chart-label">{category}</div>
                  <div className="chart-value">
                    {Math.floor(skills.filter(s => s.category === category.toLowerCase()).reduce((a, s) => a + s.level, 0) / skills.filter(s => s.category === category.toLowerCase()).length)}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Legend */}
      <div className="skill-legend">
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color" style={{ '--color': '#61DAFB' }}></div>
            <div className="legend-text">Frontend</div>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ '--color': '#339933' }}></div>
            <div className="legend-text">Backend</div>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ '--color': '#FF9900' }}></div>
            <div className="legend-text">Tools</div>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ '--color': '#9B59B6' }}></div>
            <div className="legend-text">Soft Skills</div>
          </div>
        </div>
      </div>

      {/* Floating Skill Orb */}
      <div className="skill-orb">
        <div className="orb-core"></div>
        <div className="orb-ring"></div>
        <div className="orb-particles">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="orb-particle"></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;