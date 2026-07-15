import React from 'react'
import { SVGIcon } from './SVGIcons'

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="resume-modal-overlay" onClick={onClose}>
      <div className="resume-modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-actions no-print">
          <button className="btn btn-secondary btn-sm" onClick={handlePrint}>
            <SVGIcon name="download" size={16} />
            Print / Save PDF
          </button>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
        </div>

        {/* Printable Resume Document */}
        <div className="printable-resume-document">
          <div className="resume-print-header">
            <div>
              <h1>Muskan Tamrakar</h1>
              <h2>Full Stack Developer</h2>
            </div>
            <div className="resume-contact-details">
              <div><strong>Email:</strong> developermuskan26@gmail.com</div>
              <div><strong>Phone:</strong> 6268951339</div>
              <div><strong>Location:</strong> Bhopal, MP, India</div>
            </div>
          </div>

          <div className="resume-print-body">
            
            {/* Left Column */}
            <div className="resume-print-left">
              <div className="print-section">
                <h3>Summary</h3>
                <p>
                  Frontend Developer with experience in building responsive and scalable web applications 
                  using React.js and MERN Stack. Skilled in API integration, authentication, reusable UI 
                  components, and responsive web design. Experienced in developing full-stack projects including 
                  E-Commerce and Hotel Management systems.
                </p>
              </div>

              <div className="print-section">
                <h3>Education</h3>
                <div className="print-item">
                  <h4>Bachelor of Computer Application (BCA)</h4>
                  <div className="print-meta">Vindhya Institute of Technology and Science | 2021 - 2024</div>
                </div>
                <div className="print-item">
                  <h4>Full Stack Web Development Training</h4>
                  <div className="print-meta">Cybrom Technology (6-Month Training Program)</div>
                </div>
              </div>

              <div className="print-section">
                <h3>Languages</h3>
                <p>English, Hindi</p>
              </div>
            </div>

            {/* Right Column */}
            <div className="resume-print-right">
              <div className="print-section">
                <h3>Work Experience</h3>
                
                <div className="print-item">
                  <div className="print-item-header">
                    <h4>Frontend Developer</h4>
                    <span className="print-date">Dec 2025 - Present</span>
                  </div>
                  <div className="print-meta">NetrootX Technologies</div>
                  <ul>
                    <li>Developed responsive web applications using React.js and Tailwind CSS.</li>
                    <li>Integrated REST APIs and built reusable UI components.</li>
                    <li>Improved frontend performance and responsiveness.</li>
                    <li>Collaborated with backend and design teams.</li>
                  </ul>
                </div>

                <div className="print-item">
                  <div className="print-item-header">
                    <h4>Full Stack Web Developer Trainee</h4>
                    <span className="print-date">Jul 2025 - Sep 2025</span>
                  </div>
                  <div className="print-meta">Cybrom Technology</div>
                  <ul>
                    <li>Built frontend interfaces using React.js, HTML, CSS, and JavaScript.</li>
                    <li>Developed REST APIs and integrated MongoDB database.</li>
                    <li>Implemented authentication and CRUD operations.</li>
                    <li>Followed clean coding practices in team-based projects.</li>
                  </ul>
                </div>
              </div>

              <div className="print-section">
                <h3>Certifications</h3>
                <div className="print-item">
                  <div className="print-item-header">
                    <h4>MERN Stack Development Training</h4>
                    <span className="print-date">Oct 2025 - Dec 2025</span>
                  </div>
                  <div className="print-meta">NetrootX Technologies</div>
                  <ul>
                    <li>MERN Stack Development</li>
                    <li>REST API Integration</li>
                  </ul>
                </div>
              </div>

              <div className="print-section">
                <h3>Key Skills</h3>
                <p>
                  <strong>Frontend:</strong> React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Responsive Design<br />
                  <strong>Backend & DB:</strong> Node.js, Express.js, REST APIs, JWT, MongoDB<br />
                  <strong>Tools:</strong> Git, GitHub, Postman, VS Code, Vercel, Netlify, Render
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeModal
