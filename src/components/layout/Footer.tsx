import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Footer: React.FC = () => {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()

  return (
    <>
      <div className="container-fluid bg-dark text-light footer mt-5 py-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-4">{t('footer.ourOffice')}</h4>
              <p className="mb-2">
                <i className="fa fa-map-marker-alt me-3"></i>
                123 Street, New York, USA
              </p>
              <p className="mb-2">
                <i className="fa fa-phone-alt me-3"></i>
                +012 345 67890
              </p>
              <p className="mb-2">
                <i className="fa fa-envelope me-3"></i>
                info@example.com
              </p>
              <div className="d-flex pt-2">
                <a 
                  className="btn btn-square btn-outline-light rounded-circle me-2" 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-twitter"></i>
                </a>
                <a 
                  className="btn btn-square btn-outline-light rounded-circle me-2" 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a 
                  className="btn btn-square btn-outline-light rounded-circle me-2" 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-youtube"></i>
                </a>
                <a 
                  className="btn btn-square btn-outline-light rounded-circle me-2" 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-4">{t('footer.services')}</h4>
              <Link className="btn btn-link" to="/services/financial-planning">
                Financial Planning
              </Link>
              <Link className="btn btn-link" to="/services/cash-investment">
                Cash Investment
              </Link>
              <Link className="btn btn-link" to="/services/financial-consultancy">
                Financial Consultancy
              </Link>
              <Link className="btn btn-link" to="/services/business-loans">
                Business Loans
              </Link>
              <Link className="btn btn-link" to="/services/business-analysis">
                Business Analysis
              </Link>
            </div>

            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-4">{t('footer.quickLinks')}</h4>
              <Link className="btn btn-link" to="/about">
                About Us
              </Link>
              <Link className="btn btn-link" to="/contact">
                Contact Us
              </Link>
              <Link className="btn btn-link" to="/services">
                Our Services
              </Link>
              <Link className="btn btn-link" to="/terms">
                Terms & Condition
              </Link>
              <Link className="btn btn-link" to="/support">
                Support
              </Link>
            </div>

            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-4">{t('footer.newsletter')}</h4>
              <p>{t('footer.newsletterText')}</p>
              <div className="position-relative w-100">
                <input 
                  className="form-control bg-white border-0 w-100 py-3 ps-4 pe-5" 
                  type="email" 
                  placeholder={t('footer.yourEmail')}
                />
                <button 
                  type="button"
                  className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2"
                >
                  {t('footer.signUp')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid copyright py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              &copy; {currentYear} <Link className="border-bottom" to="/">Finanza</Link>, {t('footer.allRights')}.
            </div>
            <div className="col-md-6 text-center text-md-end">
              {t('footer.designedBy')} <a className="border-bottom" href="https://htmlcodex.com" target="_blank" rel="noopener noreferrer">HTML Codex</a> 
              {' '}{t('footer.distributedBy')} <a className="border-bottom" href="https://themewagon.com" target="_blank" rel="noopener noreferrer">ThemeWagon</a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer