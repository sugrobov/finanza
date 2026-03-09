import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Testimonial } from '../../types'

const TestimonialsSection: React.FC = () => {
  const { t } = useTranslation()
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 300))
        setTestimonials([
          {
            id: 1,
            name: 'John Doe',
            profession: 'Entrepreneur',
            text: t('home.testimonials.text'),
            image: 'https://placehold.co/100x100/355EFC/FFFFFF?text=JD'
          },
          {
            id: 2,
            name: 'Jane Smith',
            profession: 'Investor',
            text: t('home.testimonials.text'),
            image: 'https://placehold.co/100x100/E93C05/FFFFFF?text=JS'
          },
          {
            id: 3,
            name: 'Bob Johnson',
            profession: 'Business Owner',
            text: t('home.testimonials.text'),
            image: 'https://placehold.co/100x100/011A41/FFFFFF?text=BJ'
          },
          {
            id: 4,
            name: 'Alice Brown',
            profession: 'Consultant',
            text: t('home.testimonials.text'),
            image: 'https://placehold.co/100x100/DFE4FD/011A41?text=AB'
          }
        ])
      } catch (error) {
        console.error('Error fetching testimonials:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTestimonials()
  }, [t])

  if (isLoading) {
    return (
      <div className="container-xxl py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center mx-auto wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '600px' }}>
          <p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
            {t('home.testimonials.title')}
          </p>
          <h1 className="display-5 mb-5">{t('home.testimonials.subtitle')}</h1>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            576: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 }
          }}
          className="testimonial-carousel"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div className="testimonial-item">
                <div className="testimonial-text border rounded p-4 pt-5 mb-5">
                  <div className="btn-square bg-white border rounded-circle">
                    <i className="fa fa-quote-right fa-2x text-primary"></i>
                  </div>
                  {testimonial.text}
                </div>
                <img
                  className="rounded-circle mb-3"
                  src={testimonial.image}
                  alt={testimonial.name}
                  style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = 'https://placehold.co/100x100/355EFC/FFFFFF?text=' + testimonial.name.charAt(0)
                  }}
                />
                <h4>{testimonial.name}</h4>
                <span>{testimonial.profession}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default TestimonialsSection