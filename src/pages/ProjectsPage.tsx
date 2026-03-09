import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import PageHeader from '../components/ui/PageHeader'
import { Project } from '../types'

const ProjectsPage: React.FC = () => {
  const { t } = useTranslation()
  const [projects, setProjects] = useState<Project[]>([])
  const [filter, setFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 500))
        setProjects([
          { id: 1, title: 'Финансовое планирование', category: 'web', image: 'https://placehold.co/600x400/355EFC/FFFFFF?text=Financial+Planning' },
          { id: 2, title: 'Денежные инвестиции', category: 'mobile', image: 'https://placehold.co/600x400/E93C05/FFFFFF?text=Cash+Investment' },
          { id: 3, title: 'Финансовый консалтинг', category: 'design', image: 'https://placehold.co/600x400/011A41/FFFFFF?text=Consultancy' },
          { id: 4, title: 'Бизнес-кредиты', category: 'web', image: 'https://placehold.co/600x400/DFE4FD/011A41?text=Business+Loans' },
          { id: 5, title: 'Управление активами', category: 'mobile', image: 'https://placehold.co/600x400/355EFC/FFFFFF?text=Asset+Management' },
          { id: 6, title: 'Страхование', category: 'design', image: 'https://placehold.co/600x400/E93C05/FFFFFF?text=Insurance' },
          { id: 7, title: 'Налоговое планирование', category: 'web', image: 'https://placehold.co/600x400/011A41/FFFFFF?text=Tax+Planning' },
          { id: 8, title: 'Пенсионные фонды', category: 'mobile', image: 'https://placehold.co/600x400/DFE4FD/011A41?text=Pension+Funds' },
          { id: 9, title: 'Инвестиционный анализ', category: 'design', image: 'https://placehold.co/600x400/355EFC/FFFFFF?text=Investment+Analysis' }
        ])
      } catch (error) {
        console.error('Error fetching projects:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <>
      <PageHeader 
        title={t('projects.title')}
        breadcrumb={{
          home: t('nav.home'),
          pages: t('nav.projects'),
          current: t('projects.title')
        }}
      />

      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center mb-5">
            <div className="btn-group" role="group">
              <button 
                className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setFilter('all')}
              >
                {t('projects.filter.all')}
              </button>
              <button 
                className={`btn ${filter === 'web' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setFilter('web')}
              >
                {t('projects.filter.web')}
              </button>
              <button 
                className={`btn ${filter === 'mobile' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setFilter('mobile')}
              >
                {t('projects.filter.mobile')}
              </button>
              <button 
                className={`btn ${filter === 'design' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setFilter('design')}
              >
                {t('projects.filter.design')}
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="row g-4">
              {filteredProjects.map((project, index) => (
                <div 
                  key={project.id} 
                  className="col-lg-4 col-md-6 wow fadeInUp" 
                  data-wow-delay={`${0.1 + (index % 3) * 0.1}s`}
                >
                  <div className="project-item">
                    <div className="project-img mb-3 position-relative">
                      <img 
                        className="img-fluid rounded" 
                        src={project.image} 
                        alt={project.title}
                        style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                      />
                      <a 
                        href="#"
                        className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-white bg-opacity-50 rounded"
                        style={{ opacity: 0, transition: 'opacity 0.3s' }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = '0')}
                      >
                        <i className="fa fa-link fa-3x text-primary"></i>
                      </a>
                    </div>
                    <div className="project-title bg-light p-3 rounded">
                      <h4 className="mb-0">{project.title}</h4>
                      <p className="text-muted mb-0">{project.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default ProjectsPage