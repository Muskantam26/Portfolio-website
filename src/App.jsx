import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import ResumeModal from './components/ResumeModal'
import { SVGIcon } from './components/SVGIcons'
import './App.css'

const App = () => {
  const [isLightMode, setIsLightMode] = useState(false)
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)

  // Toggle theme class on document element
  const handleToggleTheme = () => {
    setIsLightMode(!isLightMode)
  }

  useEffect(() => {
    if (isLightMode) {
      document.documentElement.classList.add('light-mode')
    } else {
      document.documentElement.classList.remove('light-mode')
    }
  }, [isLightMode])

  // Monitor scroll for Back-to-Top visibility
  useEffect(() => {
    const handleScrollVisibility = () => {
      if (window.scrollY > 500) {
        setShowBackToTop(true)
      } else {
        setShowBackToTop(false)
      }
    }
    window.addEventListener('scroll', handleScrollVisibility)
    return () => window.removeEventListener('scroll', handleScrollVisibility)
  }, [])

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <div className="portfolio-app-root">
      <Navbar isLightMode={isLightMode} onToggleTheme={handleToggleTheme} />
      
      <main>
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="portfolio-footer">
        <div className="container footer-container">
          <div className="footer-brand">
            <span className="logo-name">Muskan<span>.dev</span></span>
            <p>Building high performance, scalable, and responsive web applications.</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-nav">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#experience">Experience</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>
            
            <p className="copyright-text">
              &copy; {new Date().getFullYear()} Muskan Tamrakar. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Interactive Resume View Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {/* Floating Back to Top Button */}
      <button 
        className={`back-to-top-btn ${showBackToTop ? 'visible' : ''}`}
        onClick={handleScrollToTop}
        aria-label="Back to top"
      >
        <SVGIcon name="arrowUp" size={20} />
      </button>
    </div>
  )
}

export default App