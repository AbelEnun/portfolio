import { useEffect, useRef, useState } from 'react';
import '../styles/About.css';

function About() {
  const [inView, setInView] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const aboutRef = useRef(null);
  const cardRefs = useRef([]);
  const textRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            entry.target.classList.add('in-view');
            
            // Animate cards sequentially
            cardRefs.current.forEach((card, index) => {
              if (card) {
                setTimeout(() => {
                  card.classList.add('revealed');
                }, index * 200);
              }
            });

            // Animate text lines
            textRefs.current.forEach((line, index) => {
              if (line) {
                setTimeout(() => {
                  line.classList.add('typed');
                }, 1000 + (index * 300));
              }
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (aboutRef.current) observer.observe(aboutRef.current);

    const handleMouseMove = (e) => {
      if (aboutRef.current) {
        const rect = aboutRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePosition({ x, y });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      if (aboutRef.current) observer.unobserve(aboutRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const stats = [
    { number: '3+', label: 'Years Learning', suffix: 'yrs' },
    { number: '25+', label: 'Projects Built', suffix: 'proj' },
    { number: '100%', label: 'Passion Driven', suffix: '❤️' },
    { number: '∞', label: 'Curiosity', suffix: '🧠' }
  ];

  const skills = [
    { name: 'React', level: 90, color: '#61DAFB' },
    { name: 'JavaScript', level: 85, color: '#F7DF1E' },
    { name: 'CSS/SCSS', level: 88, color: '#1572B6' },
    { name: 'Node.js', level: 75, color: '#339933' }
  ];

  const interests = [
    { icon: '💻', title: 'Web Dev', desc: 'Modern frameworks & best practices' },
    { icon: '🎨', title: 'UI/UX', desc: 'Creating intuitive user experiences' },
    { icon: '🚀', title: 'Performance', desc: 'Fast, optimized applications' },
    { icon: '📚', title: 'Learning', desc: 'Always exploring new technologies' }
  ];

  const aboutText = [
    "I'm a passionate student and programmer focused on building modern,",
    "scalable web applications using React and JavaScript.",
    "I enjoy learning new technologies and turning ideas into real products.",
    "Every line of code is an opportunity to create something meaningful."
  ];

  return (
    <section 
      id="about" 
      className={`about-section ${inView ? 'visible' : ''}`} 
      ref={aboutRef}
      style={{
        '--mouse-x': `${mousePosition.x}%`,
        '--mouse-y': `${mousePosition.y}%`
      }}
    >
      {/* Background Elements */}
      <div className="about-background">
        <div className="bg-grid"></div>
        <div className="bg-lines">
          <div className="line line-1"></div>
          <div className="line line-2"></div>
          <div className="line line-3"></div>
        </div>
        <div className="floating-dots">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="dot" 
              style={{
                '--i': i,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="about-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-label">
            <span className="label-number">01</span>
            <span className="label-text">About Me</span>
            <div className="label-line"></div>
          </div>
          <h2 className="section-title">
            <span className="title-text">Crafting Digital</span>
            <span className="title-highlight">Experiences</span>
          </h2>
          <div className="title-underline">
            <div className="underline-bar"></div>
            <div className="underline-glow"></div>
          </div>
        </div>

        <div className="about-content">
          {/* Left Column - Text */}
          <div className="about-text">
            <div className="text-wrapper">
              {aboutText.map((line, index) => (
                <p 
                  key={index} 
                  className="text-line"
                  ref={el => textRefs.current[index] = el}
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Signature */}
            <div className="signature">
              <div className="signature-line"></div>
              <div className="signature-name">Abel Enun</div>
              <div className="signature-role">Developer & Student</div>
            </div>
          </div>

          {/* Right Column - Stats & Skills */}
          <div className="about-stats">
            {/* Stats Grid */}
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="stat-card"
                  ref={el => cardRefs.current[index] = el}
                >
                  <div className="stat-number-wrapper">
                    <span className="stat-number">{stat.number}</span>
                    <span className="stat-suffix">{stat.suffix}</span>
                  </div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-bar">
                    <div className="bar-fill"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="skills-section">
              <h3 className="skills-title">Core Competencies</h3>
              <div className="skills-list">
                {skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{
                          '--progress': `${skill.level}%`,
                          '--color': skill.color
                        }}
                      ></div>
                      <div className="skill-dots">
                        {[...Array(10)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`skill-dot ${i < Math.floor(skill.level / 10) ? 'filled' : ''}`}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interests Grid */}
        <div className="interests-grid">
          {interests.map((interest, index) => (
            <div 
              key={index} 
              className="interest-card"
              ref={el => cardRefs.current[4 + index] = el}
            >
              <div className="interest-icon">{interest.icon}</div>
              <h4 className="interest-title">{interest.title}</h4>
              <p className="interest-desc">{interest.desc}</p>
              <div className="interest-hover"></div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="timeline">
          <div className="timeline-line"></div>
          <div className="timeline-items">
            <div className="timeline-item">
              <div className="timeline-dot">
                <div className="dot-core"></div>
                <div className="dot-glow"></div>
              </div>
              <div className="timeline-content">
                <div className="timeline-year">2021</div>
                <div className="timeline-title">Started Programming</div>
                <div className="timeline-desc">First lines of code written</div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot">
                <div className="dot-core"></div>
                <div className="dot-glow"></div>
              </div>
              <div className="timeline-content">
                <div className="timeline-year">2022</div>
                <div className="timeline-title">Web Development Focus</div>
                <div className="timeline-desc">Dived into React & modern web</div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot">
                <div className="dot-core"></div>
                <div className="dot-glow"></div>
              </div>
              <div className="timeline-content">
                <div className="timeline-year">2023</div>
                <div className="timeline-title">Project Development</div>
                <div className="timeline-desc">Building real applications</div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot">
                <div className="dot-core"></div>
                <div className="dot-glow"></div>
              </div>
              <div className="timeline-content">
                <div className="timeline-year">2024</div>
                <div className="timeline-title">Continuous Growth</div>
                <div className="timeline-desc">Mastering advanced concepts</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="about-cta">
          <div className="cta-content">
            <div className="cta-text">Ready to build something amazing?</div>
            <a href="#contact" className="cta-button">
              <span className="button-text">Let's Connect</span>
              <div className="button-arrow">↗</div>
              <div className="button-shine"></div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;