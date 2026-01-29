import "./Projects.css";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Campus Event Finder",
      type: "Mobile App",
      description: "A cross-platform mobile application that helps students discover and RSVP to campus events with real-time updates.",
      features: [
        "Built with React Native and Expo for cross-platform compatibility",
        "Firebase integration for real-time event updates and user authentication",
        "Clean and intuitive UI/UX design focused on accessibility",
        "Seamless and interactive user experience"
      ],
      tech: ["React Native", "Expo", "Firebase", "JavaScript"],
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      icon: "📱"
    }
  ];

  return (
    <section className="projects-section">
      <div className="projects-bg"></div>
      
      <div className="projects-container">
        {/* Header */}
        <div className="projects-header">
          <div className="header-badge">
            <span className="badge-dot"></span>
            <span>My Work</span>
          </div>
          <h1 className="projects-title">
            Featured <span className="title-gradient">Projects</span>
          </h1>
          <p className="projects-subtitle">
            Building innovative solutions with modern technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="project-card"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Card Glow */}
              <div 
                className="card-glow" 
                style={{ background: project.gradient }}
              ></div>

              {/* Card Content */}
              <div className="card-content">
                {/* Header */}
                <div className="card-header">
                  <div className="project-icon">{project.icon}</div>
                  <span className="project-type">{project.type}</span>
                </div>

                {/* Title */}
                <h3 className="project-title">{project.title}</h3>
                
                {/* Description */}
                <p className="project-description">{project.description}</p>

                {/* Features */}
                <div className="features-list">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="feature-item">
                      <span className="feature-dot">•</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="project-tech">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>

                {/* Action Button */}
                <button 
                  className="view-details-btn"
                  style={{ 
                    background: project.gradient,
                  }}
                >
                  <span>View Details</span>
                  <span className="btn-arrow">→</span>
                </button>
              </div>

              {/* Decorative Corner */}
              <div 
                className="card-corner" 
                style={{ background: project.gradient }}
              ></div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="projects-footer">
          <p className="footer-text">Want to see more or collaborate?</p>
          <a href="/contact" className="footer-btn">
            <span>Get In Touch</span>
            <span className="footer-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;