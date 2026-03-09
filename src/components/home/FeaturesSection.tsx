import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

interface Feature {
  icon: string
  title: string
  description: string
  delay: string
}

const FeaturesSection: React.FC = () => {
  const { t } = useTranslation()

  const leftFeatures: Feature[] = [
    {
      icon: 'fa-check',
      title: t('home.features.fast'),
      description: 'Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo erat amet',
      delay: '0.3s'
    },
    {
      icon: 'fa-check',
      title: t('home.features.support'),
      description: 'Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo erat amet',
      delay: '0.5s'
    }
  ]

  const rightFeature: Feature = {
    icon: 'fa-check',
    title: t('home.features.secure'),
    description: 'Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo erat amet',
    delay: '0.7s'
  }

  return (
    <div className="container-xxl feature py-5">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
              {t('home.features.title')}
            </p>
            <h1 className="display-5 mb-4">{t('home.features.subtitle')}</h1>
            <p className="mb-4">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et
              eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet
            </p>
            <Link to="/about" className="btn btn-primary py-3 px-5">
              {t('home.features.readMore')}
            </Link>
          </div>

          <div className="col-lg-6">
            <div className="row g-4 align-items-center">
              <div className="col-md-6">
                <div className="row g-4">
                  {leftFeatures.map((feature, index) => (
                    <div key={index} className="col-12 wow fadeIn" data-wow-delay={feature.delay}>
                      <div className="feature-box border rounded p-4">
                        <i className={`fa ${feature.icon} fa-3x text-primary mb-3`}></i>
                        <h4 className="mb-3">{feature.title}</h4>
                        <p className="mb-3">{feature.description}</p>
                        <Link to="/about" className="fw-semi-bold">
                          {t('home.features.readMore')} <i className="fa fa-arrow-right ms-1"></i>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-md-6 wow fadeIn" data-wow-delay={rightFeature.delay}>
                <div className="feature-box border rounded p-4">
                  <i className={`fa ${rightFeature.icon} fa-3x text-primary mb-3`}></i>
                  <h4 className="mb-3">{rightFeature.title}</h4>
                  <p className="mb-3">{rightFeature.description}</p>
                  <Link to="/about" className="fw-semi-bold">
                    {t('home.features.readMore')} <i className="fa fa-arrow-right ms-1"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeaturesSection