import React from 'react'
import { SVGIcon } from './SVGIcons'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React.js', icon: 'react', level: 90 },
        { name: 'JavaScript (ES6+)', icon: 'javascript', level: 85 },
        { name: 'Tailwind CSS', icon: 'css', level: 85 },
        { name: 'HTML5', icon: 'html', level: 95 },
        { name: 'CSS3', icon: 'css', level: 90 },
        { name: 'Responsive Web Design', icon: 'react', level: 95 }
      ]
    },
    {
      title: 'Backend & APIs',
      skills: [
        { name: 'Node.js', icon: 'node', level: 80 },
        { name: 'Express.js', icon: 'express', level: 80 },
        { name: 'REST APIs', icon: 'node', level: 85 },
        { name: 'JWT Authentication', icon: 'jwt', level: 75 }
      ]
    },
    {
      title: 'Databases & Storage',
      skills: [
        { name: 'MongoDB', icon: 'mongodb', level: 80 }
      ]
    },
    {
      title: 'Tools & Platforms',
      skills: [
        { name: 'Git & GitHub', icon: 'git', level: 85 },
        { name: 'Postman', icon: 'postman', level: 80 },
        { name: 'VS Code', icon: 'vscode', level: 90 },
        { name: 'Vercel / Netlify', icon: 'vercel', level: 85 },
        { name: 'Render', icon: 'render', level: 75 }
      ]
    }
  ]

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, catIdx) => (
            <div key={catIdx} className="skills-category-card glass-panel">
              <h3>{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="skill-item">
                    <div className="skill-info">
                      <div className="skill-name-container">
                        <SVGIcon name={skill.icon} size={18} className="skill-icon" />
                        <span>{skill.name}</span>
                      </div>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-progress-bg">
                      <div 
                        className="skill-progress-bar" 
                        style={{ '--target-width': `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
