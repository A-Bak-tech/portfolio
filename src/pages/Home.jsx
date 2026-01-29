import { useEffect, useState } from "react";
import profileImg from "../assets/Profess Image.png";
import "./Home.css";

function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="home-hero">
      {/* Animated Background */}
      <div className="bg-gradient"></div>
      <div className="bg-grid"></div>
      
      {/* Cursor Follower */}
      <div 
        className="cursor-glow" 
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
        }}
      ></div>

      <div className="hero-container">
        <div className="hero-content">
          
          {/* Left Content */}
          <div className="text-content">
            <div className="welcome-badge">
              <span className="badge-dot"></span>
              <span>Available for work</span>
            </div>
            
            <h1 className="main-title">
              <span className="title-line">Hi, I'm</span>
              <span className="title-name">Alyssa Baker</span>
              <span className="title-emoji">👋</span>
            </h1>

            <div className="subtitle-box">
              <p className="subtitle">
                Computer Science Student & <span className="text-gradient">Software Developer</span>
              </p>
            </div>

            <p className="description">
              Motivated Computer Science undergraduate with a strong foundation in 
              object-oriented programming, data structures, and algorithms. Building 
              scalable, user-focused applications with JavaScript, Python, and the MERN stack.
            </p>

            {/* CTA Buttons */}
            <div className="cta-buttons">
              <a href="/projects" className="btn btn-primary">
                <span className="btn-text">View My Work</span>
                <span className="btn-arrow">→</span>
                <div className="btn-shine"></div>
              </a>

              <a href="/resume.pdf" className="btn btn-secondary">
                <span className="btn-text">Download CV</span>
                <span className="btn-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                  </svg>
                </span>
                <div className="btn-glow"></div>
              </a>
            </div>

            {/* Tech Stack */}
            <div className="tech-stack">
              <span className="tech-label">Tech Stack:</span>
              <div className="tech-pills">
                <span className="tech-pill">React</span>
                <span className="tech-pill">React Native</span>
                <span className="tech-pill">JavaScript</span>
                <span className="tech-pill">Python</span>
                <span className="tech-pill">MongoDB</span>
                <span className="tech-pill">Node.js</span>
              </div>
            </div>

            {/* Stats */}
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">1</div>
                <div className="stat-label">Project</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">6+</div>
                <div className="stat-label">Technologies</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Passion</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="image-content">
            <div className="image-frame">
              {/* Decorative Elements */}
              <div className="deco-circle circle-1"></div>
              <div className="deco-circle circle-2"></div>
              <div className="deco-square square-1"></div>
              <div className="deco-square square-2"></div>
              
              {/* Main Image */}
              <div className="profile-image-wrapper">
                <div className="image-glow"></div>
                <img 
                  src={profileImg} 
                  alt="Alyssa Baker" 
                  className="profile-image"
                />
                
                {/* Floating Badge */}
                <div className="floating-badge">
                  <div className="badge-icon">💻</div>
                  <div className="badge-content">
                    <div className="badge-title">CS Student</div>
                    <div className="badge-subtitle">Building the future</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-text">Scroll to explore</div>
        <div className="scroll-arrow">↓</div>
      </div>
    </section>
  );
}

export default Home;