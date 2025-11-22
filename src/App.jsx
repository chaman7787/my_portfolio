import './App.css'
import { useState } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleDownloadResume = () => {
    // Open resume in new tab for download/print
    window.open('/resume.html', '_blank');
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <a href="#" className="nav-logo">
            <span className="gradient-text">Portfolio</span>
          </a>
          
          <button 
            className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
            <li><a href="#about" className="nav-link" onClick={closeMobileMenu}>About</a></li>
            <li><a href="#projects" className="nav-link" onClick={closeMobileMenu}>Projects</a></li>
            <li><a href="#contact" className="nav-link" onClick={closeMobileMenu}>Contact</a></li>
          </ul>
        </div>
      </nav>

      <Hero onDownloadResume={handleDownloadResume} />
      <About />
      <Projects />
      <Contact />

      <footer className="footer">
        <p>&copy; 2025 Chaman Jangid. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
