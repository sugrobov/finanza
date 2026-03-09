import React, { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { RootState } from '../../store' 
import LanguageSwitcher from '../ui/LanguageSwitcher'

const Header: React.FC = () => {
  const { t } = useTranslation()
  const { isAuthenticated } = useSelector((state: RootState) => state.auth) // Теперь работает
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 45) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('mobile-menu-open')
    } else {
      document.body.classList.remove('mobile-menu-open')
    }
  }, [isMobileMenuOpen])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <div 
        className={`overlay ${isMobileMenuOpen ? 'active' : ''}`} 
        onClick={closeMobileMenu}
      />

      <div className={`container-fluid fixed-top px-0 wow fadeIn ${isScrolled ? 'bg-white shadow' : ''}`} data-wow-delay="0.1s">
        <div className="top-bar row gx-0 align-items-center d-none d-lg-flex">
          <div className="col-lg-6 px-5 text-start">
            <small>
              <i className="fa fa-map-marker-alt text-primary me-2"></i>
              123 Street, New York, USA
            </small>
            <small className="ms-4">
              <i className="fa fa-clock text-primary me-2"></i>
              9.00 am - 9.00 pm
            </small>
          </div>
          <div className="col-lg-6 px-5 text-end">
            <small>
              <i className="fa fa-envelope text-primary me-2"></i>
              info@example.com
            </small>
            <small className="ms-4">
              <i className="fa fa-phone-alt text-primary me-2"></i>
              +012 345 6789
            </small>
          </div>
        </div>

        <nav className="navbar navbar-expand-lg navbar-light py-lg-0 px-lg-5 wow fadeIn" data-wow-delay="0.1s">
          <Link to="/" className="navbar-brand ms-4 ms-lg-0" onClick={closeMobileMenu}>
            <h1 className="display-5 text-primary m-0">Finanza</h1>
          </Link>

          <button 
            type="button" 
            className="navbar-toggler me-4" 
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${isMobileMenuOpen ? 'show' : ''}`} id="navbarCollapse">
            <div className="navbar-nav ms-auto p-4 p-lg-0">
              <NavLink 
                to="/" 
                className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                {t('nav.home')}
              </NavLink>
              <NavLink 
                to="/about" 
                className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                {t('nav.about')}
              </NavLink>
              <NavLink 
                to="/projects" 
                className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                {t('nav.projects')}
              </NavLink>
              <NavLink 
                to="/contact" 
                className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                {t('nav.contact')} 
              </NavLink>
              <NavLink 
                to="/register" 
                className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                {t('nav.register')}
              </NavLink>
              
              {isAuthenticated ? (
                <NavLink 
                  to="/logout" 
                  className="nav-item nav-link"
                  onClick={closeMobileMenu}
                >
                  {t('nav.logout')}
                </NavLink>
              ) : (
                <NavLink 
                  to="/login" 
                  className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  {t('nav.login')}
                </NavLink>
              )}
            </div>

            <div className="d-none d-lg-flex ms-2 align-items-center">
              <LanguageSwitcher />
              <a 
                className="btn btn-light btn-sm-square rounded-circle ms-3" 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <small className="fab fa-facebook-f text-primary"></small>
              </a>
              <a 
                className="btn btn-light btn-sm-square rounded-circle ms-3" 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <small className="fab fa-twitter text-primary"></small>
              </a>
              <a 
                className="btn btn-light btn-sm-square rounded-circle ms-3" 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <small className="fab fa-linkedin-in text-primary"></small>
              </a>
            </div>

            <div className="d-lg-none text-center mt-4">
              <div className="d-flex justify-content-center">
                <a 
                  className="btn btn-light btn-sm-square rounded-circle mx-1" 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <small className="fab fa-facebook-f text-primary"></small>
                </a>
                <a 
                  className="btn btn-light btn-sm-square rounded-circle mx-1" 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <small className="fab fa-twitter text-primary"></small>
                </a>
                <a 
                  className="btn btn-light btn-sm-square rounded-circle mx-1" 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <small className="fab fa-linkedin-in text-primary"></small>
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}

export default Header