import React, { useState, useEffect } from 'react'
import { SVGIcon } from './SVGIcons'

const navLinks = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Experience', target: 'experience' },
  { label: 'Projects', target: 'projects' },
  { label: 'Contact', target: 'contact' }
]

const Navbar = ({ isLightMode, onToggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')


  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120 // offset for navbar height

      for (const link of navLinks) {
        const element = document.getElementById(link.target)
        if (element) {
          const top = element.offsetTop
          const height = element.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.target)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (targetId) => {
    setIsMobileMenuOpen(false)
    const element = document.getElementById(targetId)
    if (element) {
      const offset = 80 // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
      setActiveSection(targetId)
    }
  }

  return (
    <header className="navbar-header glass-panel">
      <div className="container navbar-container">
        <a href="#home" className="navbar-logo" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }}>
          Muskan<span>.dev</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.target}>
                <a
                  href={`#${link.target}`}
                  className={activeSection === link.target ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(link.target)
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Controls */}
        <div className="navbar-actions">
          <button 
            className="theme-toggle-btn" 
            onClick={onToggleTheme} 
            aria-label="Toggle Theme"
            title={isLightMode ? "Switch to Dark Mode" : "Switch to Light Mode"}
          >
            <SVGIcon name={isLightMode ? 'moon' : 'sun'} size={20} />
          </button>

          <button 
            className={`hamburger-btn ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-nav-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {navLinks.map((link) => (
            <li key={link.target}>
              <a
                href={`#${link.target}`}
                className={activeSection === link.target ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.target)
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Navbar
