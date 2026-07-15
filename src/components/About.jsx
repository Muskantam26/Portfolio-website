import React from 'react'
import { SVGIcon } from './SVGIcons'

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-grid">
          {/* Detailed Bio Card */}
          <div className="about-bio-card glass-panel">
            <h3>Professional Summary</h3>
            <p>
              I am a Frontend & Full Stack Developer with strong expertise in the MERN stack (MongoDB, Express.js, React.js, Node.js). 
              I specialize in creating clean, reusable UI components, integrating RESTful APIs, and implementing secure token-based (JWT) 
              authentications.
            </p>
            <p>
              I hold a Bachelor of Computer Application (BCA) and have undergone rigorous full-stack training programs. 
              My passion lies in coding modular systems, optimization of load performance, and collaborating effectively to build modern web solutions.
            </p>

            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon-box">
                  <SVGIcon name="react" size={24} />
                </div>
                <div>
                  <h4>Frontend Architecture</h4>
                  <p>Building modular, component-based UIs with clean state management.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon-box">
                  <SVGIcon name="node" size={24} />
                </div>
                <div>
                  <h4>Backend Development</h4>
                  <p>Creating robust servers, APIs, and authorization controls.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Info & Stats Panel */}
          <div className="about-details-card">
            <div className="info-box glass-panel">
              <h3>Education & Credentials</h3>
              
              <div className="credentials-timeline">
                <div className="credential-item">
                  <div className="credential-icon">
                    <SVGIcon name="education" size={18} />
                  </div>
                  <div className="credential-info">
                    <span className="credential-date">2021 - 2024</span>
                    <h4>Bachelor of Computer Application (BCA)</h4>
                    <p>Vindhya Institute of Technology and Science</p>
                  </div>
                </div>

                <div className="credential-item">
                  <div className="credential-icon">
                    <SVGIcon name="certification" size={18} />
                  </div>
                  <div className="credential-info">
                    <span className="credential-date">6-Month Training</span>
                    <h4>Full Stack Web Development Training</h4>
                    <p>Cybrom Technology</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="languages-box glass-panel">
              <h3>Languages Spoken</h3>
              <div className="lang-tags">
                <div className="lang-tag">
                  <span className="lang-dot english"></span>
                  <strong>English</strong>
                  <span className="lang-level">Professional</span>
                </div>
                <div className="lang-tag">
                  <span className="lang-dot hindi"></span>
                  <strong>Hindi</strong>
                  <span className="lang-level">Native</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
