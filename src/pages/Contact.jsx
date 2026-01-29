import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission (you can add email service integration later)
    console.log("Form submitted:", formData);
    alert("Thanks for reaching out! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: "📧",
      label: "Email",
      value: "alyssajbaker04@gmail.com",
      link: "mailto:alyssajbaker04@gmail.com",
      color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "Alyssa Baker",
      link: "https://linkedin.com/in/alyssa-baker-541b272b1",
      color: "linear-gradient(135deg, #0077b5 0%, #00a0dc 100%)"
    },
    {
      icon: "💻",
      label: "GitHub",
      value: "@A-Bak-tech",
      link: "https://github.com/A-Bak-tech",
      color: "linear-gradient(135deg, #6e5494 0%, #a569bd 100%)"
    }
  ];

  return (
    <section className="contact-section">
      <div className="contact-bg"></div>
      
      <div className="contact-container">
        {/* Header */}
        <div className="contact-header">
          <div className="header-badge">
            <span className="badge-dot"></span>
            <span>Get In Touch</span>
          </div>
          <h1 className="contact-title">
            Let's <span className="title-gradient">Connect</span>
          </h1>
          <p className="contact-subtitle">
            Have a project in mind or just want to chat? Feel free to reach out!
          </p>
        </div>

        <div className="contact-content">
          
          {/* Left Side - Contact Info Cards */}
          <div className="contact-info">
            <div className="info-grid">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  target={info.link.startsWith("http") ? "_blank" : undefined}
                  rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="info-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="card-glow" style={{ background: info.color }}></div>
                  
                  <div className="info-icon" style={{ background: info.color }}>
                    {info.icon}
                  </div>
                  
                  <div className="info-content">
                    <div className="info-label">{info.label}</div>
                    <div className="info-value">{info.value}</div>
                  </div>

                  <div className="info-arrow">→</div>
                </a>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="availability-card">
              <div className="availability-header">
                <div className="status-indicator">
                  <span className="status-dot"></span>
                  <span className="status-text">Available for Opportunities</span>
                </div>
              </div>
              <p className="availability-text">
                Currently seeking <strong>Software Developer Internship</strong> positions 
                for Summer 2025. Open to full-time opportunities post-graduation.
              </p>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="contact-form-wrapper">
            <div className="form-card">
              <h2 className="form-title">Send a Message</h2>
              <p className="form-subtitle">
                I'll get back to you as soon as possible!
              </p>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    className="form-textarea"
                    rows="5"
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  <span>Send Message</span>
                  <span className="btn-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                    </svg>
                  </span>
                  <div className="btn-shine"></div>
                </button>
              </form>
            </div>

            {/* Decorative Elements */}
            <div className="form-decoration deco-1"></div>
            <div className="form-decoration deco-2"></div>
          </div>

        </div>

        {/* Location Badge */}
        <div className="location-badge">
          <span className="location-icon">📍</span>
          <span>Based in Montgomery, Alabama</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;