import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader'

const NotFoundPage: React.FC = () => {
  const { t } = useTranslation()

  return (
    <>
      <PageHeader 
        title={t('404.title')}
        breadcrumb={{
          home: t('nav.home'),
          pages: 'Pages',
          current: t('404.title')
        }}
      />
      
      <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
        <div className="container text-center">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <i className="bi bi-exclamation-triangle display-1 text-primary"></i>
              <h1 className="display-1">404</h1>
              <h1 className="mb-4">{t('404.message')}</h1>
              <p className="mb-4">{t('404.description')}</p>
              <Link to="/" className="btn btn-primary py-3 px-5">
                {t('404.goHome')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default NotFoundPage