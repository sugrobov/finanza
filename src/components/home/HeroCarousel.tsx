import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

interface Slide {
  id: number
  image: string
  title: string
  subtitle: string
}

const HeroCarousel: React.FC = () => {
  const { t } = useTranslation()
  const [currentSlide, setCurrentSlide] = useState(0)

const slides: Slide[] = [
  {
    id: 1,
    image: 'https://placehold.co/1920x800/355EFC/FFFFFF?text=Financial+Services',
    title: t('home.title'),
    subtitle: t('home.welcome')
  },
  {
    id: 2,
    image: 'https://placehold.co/1920x800/E93C05/FFFFFF?text=Investment+Solutions',
    title: 'True Financial Support For You',
    subtitle: t('home.welcome')
  }
]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  return (
    <div className="container-fluid p-0 mb-5 wow fadeIn" data-wow-delay="0.1s">
      <div className="carousel slide carousel-fade position-relative">
        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div 
              key={slide.id} 
              className={`carousel-item ${index === currentSlide ? 'active' : ''}`}
              style={{ transition: 'opacity 0.5s ease' }}
            >
              <img 
                className="w-100" 
                src={slide.image} 
                alt={slide.title}
                style={{ height: '80vh', objectFit: 'cover' }}
              />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row justify-content-start">
                    <div className="col-lg-8">
                      <p className="d-inline-block border border-white rounded text-primary fw-semi-bold py-1 px-3 animated slideInDown">
                        {slide.subtitle}
                      </p>
                      <h1 className="display-1 mb-4 animated slideInDown">{slide.title}</h1>
                      <Link to="/about" className="btn btn-primary py-3 px-5 animated slideInDown">
                        {t('home.explore')}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button 
          className="carousel-control-prev" 
          type="button"
          onClick={goToPrev}
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button 
          className="carousel-control-next" 
          type="button"
          onClick={goToNext}
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>

        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={index === currentSlide ? 'active' : ''}
              onClick={() => goToSlide(index)}
              aria-current={index === currentSlide ? 'true' : 'false'}
              aria-label={`Slide ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HeroCarousel