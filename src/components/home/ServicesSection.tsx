import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

interface Service {
  id: string
  title: string
  icon: string
  image: string
}

const ServicesSection: React.FC = () => {
  const { t } = useTranslation()
  const [activeService, setActiveService] = useState('tab-pane-1')

const services: Service[] = [
  { 
    id: 'tab-pane-1', 
    title: t('home.services.planning'), 
    icon: 'fa-bars', 
    image: 'https://placehold.co/600x400/355EFC/FFFFFF?text=Financial+Planning' 
  },
  { 
    id: 'tab-pane-2', 
    title: t('home.services.investment'), 
    icon: 'fa-bars', 
    image: 'https://placehold.co/600x400/E93C05/FFFFFF?text=Cash+Investment' 
  },
  { 
    id: 'tab-pane-3', 
    title: t('home.services.consultancy'), 
    icon: 'fa-bars', 
    image: 'https://placehold.co/600x400/011A41/FFFFFF?text=Financial+Consultancy' 
  },
  { 
    id: 'tab-pane-4', 
    title: t('home.services.loans'), 
    icon: 'fa-bars', 
    image: 'https://placehold.co/600x400/DFE4FD/011A41?text=Business+Loans' 
  }
]

  const activeServiceData = services.find(s => s.id === activeService) || services[0]

  return (
    <div className="container-xxl service py-5">
      <div className="container">
        <div className="text-center mx-auto wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '600px' }}>
          <p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
            {t('home.services.title')}
          </p>
          <h1 className="display-5 mb-5">{t('home.services.subtitle')}</h1>
        </div>

        <div className="row g-4 wow fadeInUp" data-wow-delay="0.3s">
          <div className="col-lg-4">
            <div className="nav nav-pills d-flex justify-content-between w-100 h-100 me-4">
              {services.map((service) => (
                <button
                  key={service.id}
                  className={`nav-link w-100 d-flex align-items-center text-start border p-4 mb-4 ${activeService === service.id ? 'active' : ''}`}
                  onClick={() => setActiveService(service.id)}
                  type="button"
                >
                  <h5 className="m-0">
                    <i className={`fa ${service.icon} text-primary me-3`}></i>
                    {service.title}
                  </h5>
                </button>
              ))}
            </div>
          </div>

          <div className="col-lg-8">
            <div className="tab-content w-100">
              <div className="tab-pane fade show active">
                <div className="row g-4">
                  <div className="col-md-6" style={{ minHeight: '350px' }}>
                    <div className="position-relative h-100">
                      <img 
                        className="position-absolute rounded w-100 h-100" 
                        src={activeServiceData.image}
                        style={{ objectFit: 'cover' }} 
                        alt={activeServiceData.title}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = 'https://placehold.co/600x400/355EFC/FFFFFF?text=Service'
                        }}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <h3 className="mb-4">{t('home.services.experience')}</h3>
                    <p className="mb-4">
                      Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. 
                      Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo erat amet.
                    </p>
                    <p><i className="fa fa-check text-primary me-3"></i>{t('home.services.secured')}</p>
                    <p><i className="fa fa-check text-primary me-3"></i>{t('home.services.credit')}</p>
                    <p><i className="fa fa-check text-primary me-3"></i>{t('home.services.cash')}</p>
                    <Link to="/services" className="btn btn-primary py-3 px-5 mt-3">
                      {t('home.features.readMore')}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServicesSection