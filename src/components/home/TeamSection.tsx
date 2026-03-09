import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TeamMember } from '../../types'

const TeamSection: React.FC = () => {
  const { t } = useTranslation()
  const [team, setTeam] = useState<TeamMember[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 300))
        setTeam([
          {
            id: 1,
            name: t('home.team.member1'),
            position: 'CEO',
            image: 'https://placehold.co/400x500/355EFC/FFFFFF?text=Kate+Winslet',
            social: {
              facebook: '#',
              twitter: '#',
              instagram: '#'
            }
          },
          {
            id: 2,
            name: t('home.team.member2'),
            position: 'CFO',
            image: 'https://placehold.co/400x500/E93C05/FFFFFF?text=Jac+Jacson',
            social: {
              facebook: '#',
              twitter: '#',
              instagram: '#'
            }
          },
          {
            id: 3,
            name: t('home.team.member3'),
            position: 'CTO',
            image: 'https://placehold.co/400x500/011A41/FFFFFF?text=Doris+Jordan',
            social: {
              facebook: '#',
              twitter: '#',
              instagram: '#'
            }
          }
        ])
      } catch (error) {
        console.error('Error fetching team:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTeam()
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
            {t('home.team.title')}
          </p>
          <h1 className="display-5 mb-5">{t('home.team.subtitle')}</h1>
        </div>

        <div className="row g-4">
          {team.map((member, index) => (
            <div
              key={member.id}
              className="col-lg-4 col-md-6 wow fadeInUp"
              data-wow-delay={`${0.1 + index * 0.2}s`}
            >
              <div className="team-item">
                <img
                  className="img-fluid rounded"
                  src={member.image}
                  alt={member.name}
                  style={{ width: '100%', height: '350px', objectFit: 'cover' }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = 'https://placehold.co/400x500/355EFC/FFFFFF?text=' + member.name.replace(/ /g, '+')
                  }}
                />
                <div className="team-text">
                  <h4 className="mb-0">{member.name}</h4>
                  <p className="text-muted mb-2">{member.position}</p>
                  <div className="team-social d-flex">
                    <a className="btn btn-square rounded-circle mx-1" href={member.social?.facebook}>
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a className="btn btn-square rounded-circle mx-1" href={member.social?.twitter}>
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a className="btn btn-square rounded-circle mx-1" href={member.social?.instagram}>
                      <i className="fab fa-instagram"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TeamSection