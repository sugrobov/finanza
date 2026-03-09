import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'
import { Project } from '../../types'

const ProjectsSection: React.FC = () => {
  const { t } = useTranslation()
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 500))
        setProjects([
          { 
            id: 1, 
            title: 'Финансовое планирование', 
            category: 'web', 
            image: 'https://placehold.co/600x400/355EFC/FFFFFF?text=Financial+Planning'
          },
          { 
            id: 2, 
            title: 'Денежные инвестиции', 
            category: 'mobile', 
            image: 'https://placehold.co/600x400/E93C05/FFFFFF?text=Cash+Investment'
          },
          { 
            id: 3, 
            title: 'Финансовый консалтинг', 
            category: 'design', 
            image: 'https://placehold.co/600x400/011A41/FFFFFF?text=Consultancy' 
          },
          { 
            id: 4, 
            title: 'Бизнес-кредиты', 
            category: 'web', 
            image: 'https://placehold.co/600x400/DFE4FD/011A41?text=Business+Loans' 
          }
        ])
      } catch (error) {
        console.error('Error fetching projects:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProjects()
  }, [])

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
            {t('home.projects.title')}
          </p>
          <h1 className="display-5 mb-5">{t('home.projects.subtitle')}</h1>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={25}
          slidesPerView={1}
          navigation={{
            prevEl: '.project-prev',
            nextEl: '.project-next',
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            576: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 }
          }}
          className="project-carousel"
        >
          {projects.map((project) => (
            <SwiperSlide key={project.id}>
              <div className="project-item pe-5 pb-5">
                <div className="project-img mb-3">
                  <img 
                    className="img-fluid rounded" 
                    src={project.image} 
                    alt={project.title}
                    style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = 'https://placehold.co/600x400/355EFC/FFFFFF?text=' + project.title.replace(/ /g, '+')
                    }}
                  />
                  <Link to={`/projects/${project.id}`}>
                    <i className="fa fa-link fa-3x text-primary"></i>
                  </Link>
                </div>
                <div className="project-title">
                  <h4 className="mb-0">{project.title}</h4>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="text-center mt-4">
          <button className="project-prev btn btn-primary btn-sm-square rounded-circle mx-2">
            <i className="bi bi-chevron-left"></i>
          </button>
          <button className="project-next btn btn-primary btn-sm-square rounded-circle mx-2">
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProjectsSection