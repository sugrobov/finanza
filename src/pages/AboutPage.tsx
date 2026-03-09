import React from 'react'
import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader'
import AboutSection from '../components/home/AboutSection'
import FactsSection from '../components/home/FactsSection'
import TeamSection from '../components/home/TeamSection'

const AboutPage: React.FC = () => {
  const { t } = useTranslation()

  return (
    <>
      <PageHeader 
        title={t('about.title')}
        breadcrumb={{
          home: t('nav.home'),
          pages: t('nav.about'),
          current: t('about.title')
        }}
      />
      <AboutSection />
      <FactsSection />
      <TeamSection />
    </>
  )
}

export default AboutPage