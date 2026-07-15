import React from 'react'
import { SVGIcon } from './SVGIcons'

const Experience = () => {
  const experiences = [
    {
      type: 'work',
      role: 'Frontend Developer',
      company: 'NetrootX Technologies',
      period: 'Dec 2025 - Present',
      bullets: [
        'Developed responsive web applications using React.js and Tailwind CSS.',
        'Integrated REST APIs and built reusable UI components.',
        'Improved frontend performance and page-load responsiveness.',
        'Collaborated closely with backend developers and design teams.'
      ]
    },
    {
      type: 'certificate',
      role: 'MERN Stack Development Training',
      company: 'NetrootX Technologies',
      period: 'Oct 2025 - Dec 2025',
      bullets: [
        'Advanced training in MERN Stack (MongoDB, Express, React, Node.js).',
        'Implemented full CRUD databases and token authorization structures.',
        'Integrated REST APIs with responsive frontend rendering.'
      ]
    },
    {
      type: 'work',
      role: 'Full Stack Web Developer Trainee',
      company: 'Cybrom Technology',
      period: 'Jul 2025 - Sep 2025',
      bullets: [
        'Built dynamic frontend user interfaces using React.js, HTML5, CSS3, and JavaScript.',
        'Developed backend servers with Express.js and integrated MongoDB database schemas.',
        'Implemented JWT token authentication and full CRUD database operations.',
        'Followed clean, modular coding practices in team-oriented project builds.'
      ]
    }
  ]

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title">Work Experience & Training</h2>
        
        <div className="timeline-container">
          <div className="timeline-line"></div>
          
          {experiences.map((exp, index) => (
            <div key={index} className={`timeline-item ${exp.type === 'certificate' ? 'timeline-cert' : ''}`}>
              <div className="timeline-dot-wrapper">
                <div className="timeline-dot">
                  <SVGIcon name={exp.type === 'work' ? 'work' : 'certification'} size={14} />
                </div>
              </div>
              
              <div className="timeline-card glass-panel">
                <div className="timeline-header">
                  <div>
                    <span className="timeline-tag">{exp.type === 'work' ? 'Job Role' : 'Certification'}</span>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <h4 className="timeline-company">{exp.company}</h4>
                  </div>
                  <span className="timeline-period">{exp.period}</span>
                </div>
                
                <ul className="timeline-details">
                  {exp.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
