import React, { useState, useEffect } from 'react'
import { SVGIcon } from './SVGIcons'

const words = ['Full Stack Developer', 'Frontend Specialist', 'MERN Stack Expert']

const Hero = ({ onOpenResume }) => {
  const [wordIndex, setWordIndex] = useState(0)

  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [typingSpeed, setTypingSpeed] = useState(150)

  useEffect(() => {
    const handleType = () => {
      const fullWord = words[wordIndex]
      if (!isDeleting) {
        // Typing
        setCurrentText(fullWord.substring(0, currentText.length + 1))
        setTypingSpeed(100)

        if (currentText === fullWord) {
          // Pause before deleting
          setTypingSpeed(2000)
          setIsDeleting(true)
        }
      } else {
        // Deleting
        setCurrentText(fullWord.substring(0, currentText.length - 1))
        setTypingSpeed(50)

        if (currentText === '') {
          setIsDeleting(false)
          setWordIndex((prev) => (prev + 1) % words.length)
          setTypingSpeed(500)
        }
      }
    }

    const timer = setTimeout(handleType, typingSpeed)
    return () => clearTimeout(timer)
  }, [currentText, isDeleting, wordIndex, typingSpeed])

  const handleContactClick = (e) => {
    e.preventDefault()
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      const offset = 80
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = contactSection.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-subtitle">Welcome to my Portfolio</span>
          <h1 className="hero-title">
            Hi, I'm <span className="highlight-text">Muskan Tamrakar</span>
          </h1>
          <h2 className="hero-typing-title">
            I am a <span className="typing-cursor">{currentText}</span>
          </h2>
          <p className="hero-description">
            Frontend Developer with experience in building responsive and scalable web applications 
            using React.js and MERN Stack. Passionate about API integration, authentication, and 
            crafting seamless user interfaces.
          </p>

          <div className="hero-cta-buttons">
            <a href="#contact" className="btn btn-primary" onClick={handleContactClick}>
              Let's Connect
              <SVGIcon name="email" size={18} />
            </a>
            <button className="btn btn-secondary" onClick={onOpenResume}>
              View Resume
              <SVGIcon name="download" size={18} />
            </button>
          </div>

          <div className="hero-social-info">
            <a href="mailto:developermuskan26@gmail.com" className="social-pill" title="Email">
              <SVGIcon name="email" size={16} />
              <span>developermuskan26@gmail.com</span>
            </a>
            <a href="tel:6268951339" className="social-pill" title="Phone">
              <SVGIcon name="phone" size={16} />
              <span>6268951339</span>
            </a>
            <div className="social-pill" title="Location">
              <SVGIcon name="location" size={16} />
              <span>Bhopal, MP</span>
            </div>
            <a href="https://github.com/Muskantam26" target="_blank" rel="noopener noreferrer" className="social-pill github-pill" title="GitHub">
              <SVGIcon name="github" size={16} />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-frame">
            <div className="glow-ring"></div>
            <img src="/avatar.png" alt="Muskan Tamrakar avatar" className="avatar-image" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
