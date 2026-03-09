import React from 'react'
import HeroCarousel from '../components/home/HeroCarousel'
import AboutSection from '../components/home/AboutSection'
import FactsSection from '../components/home/FactsSection'
import FeaturesSection from '../components/home/FeaturesSection'
import ServicesSection from '../components/home/ServicesSection'
import CallbackSection from '../components/home/CallbackSection'
import ProjectsSection from '../components/home/ProjectsSection'
import TeamSection from '../components/home/TeamSection'
import TestimonialsSection from '../components/home/TestimonialsSection'

const HomePage: React.FC = () => {
  return (
    <>
      <HeroCarousel />
      <AboutSection />
      <FactsSection />
      <FeaturesSection />
      <ServicesSection />
      <CallbackSection />
      <ProjectsSection />
      <TeamSection />
      <TestimonialsSection />
    </>
  )
}

export default HomePage