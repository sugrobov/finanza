import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface TabProps {
  id: string
  label: string
  content: string[]
}

const AboutSection: React.FC = () => {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('story')

  const tabs: TabProps[] = [
    {
      id: 'story',
      label: t('home.about.story'),
      content: [t('home.about.storyText1'), t('home.about.storyText2')]
    },
    {
      id: 'mission',
      label: t('home.about.mission'),
      content: [t('home.about.missionText1'), t('home.about.missionText2')]
    },
    {
      id: 'vision',
      label: t('home.about.vision'),
      content: [t('home.about.visionText1'), t('home.about.visionText2')]
    }
  ]

  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-4 align-items-end mb-4">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <img
              className="img-fluid rounded"
              src="https://placehold.co/600x400/355EFC/FFFFFF?text=About+Us"
              alt="About Us"
              style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
            />
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
            <p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
              {t('home.about.title')}
            </p>
            <h1 className="display-5 mb-4">{t('home.about.subtitle')}</h1>
            <p className="mb-4">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et
              eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet
            </p>

            <div className="border rounded p-4">
              <nav>
                <div className="nav nav-tabs mb-3" id="nav-tab" role="tablist">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      className={`nav-link fw-semi-bold ${activeTab === tab.id ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                      type="button"
                      role="tab"
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </nav>

              <div className="tab-content" id="nav-tabContent">
                {tabs.map((tab) => (
                  <div
                    key={tab.id}
                    className={`tab-pane fade ${activeTab === tab.id ? 'show active' : ''}`}
                    role="tabpanel"
                  >
                    {tab.content.map((text, index) => (
                      <p key={index} className={index === tab.content.length - 1 ? 'mb-0' : ''}>
                        {text}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border rounded p-4 wow fadeInUp" data-wow-delay="0.1s">
          <div className="row g-4">
            <div className="col-lg-4 wow fadeIn" data-wow-delay="0.1s">
              <div className="h-100">
                <div className="d-flex">
                  <div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
                    <i className="fa fa-times text-white"></i>
                  </div>
                  <div className="ps-3">
                    <h4>No Hidden Cost</h4>
                    <span>Clita erat ipsum lorem sit sed stet duo justo</span>
                  </div>
                  <div className="border-end d-none d-lg-block"></div>
                </div>
                <div className="border-bottom mt-4 d-block d-lg-none"></div>
              </div>
            </div>

            <div className="col-lg-4 wow fadeIn" data-wow-delay="0.3s">
              <div className="h-100">
                <div className="d-flex">
                  <div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
                    <i className="fa fa-users text-white"></i>
                  </div>
                  <div className="ps-3">
                    <h4>Dedicated Team</h4>
                    <span>Clita erat ipsum lorem sit sed stet duo justo</span>
                  </div>
                  <div className="border-end d-none d-lg-block"></div>
                </div>
                <div className="border-bottom mt-4 d-block d-lg-none"></div>
              </div>
            </div>

            <div className="col-lg-4 wow fadeIn" data-wow-delay="0.5s">
              <div className="h-100">
                <div className="d-flex">
                  <div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
                    <i className="fa fa-phone text-white"></i>
                  </div>
                  <div className="ps-3">
                    <h4>24/7 Available</h4>
                    <span>Clita erat ipsum lorem sit sed stet duo justo</span>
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

export default AboutSection