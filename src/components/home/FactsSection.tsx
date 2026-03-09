import React from 'react'
import { useTranslation } from 'react-i18next'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

interface FactItem {
  icon: string
  value: number
  label: string
  delay: string
}

const FactsSection: React.FC = () => {
  const { t } = useTranslation()
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  })

  const facts: FactItem[] = [
    { icon: 'fa-users', value: 1234, label: t('home.facts.clients'), delay: '0.1s' },
    { icon: 'fa-check', value: 1234, label: t('home.facts.projects'), delay: '0.3s' },
    { icon: 'fa-users-cog', value: 1234, label: t('home.facts.staff'), delay: '0.5s' },
    { icon: 'fa-award', value: 1234, label: t('home.facts.awards'), delay: '0.7s' }
  ]

  return (
    <div className="container-fluid facts my-5 py-5" ref={ref}>
      <div className="container py-5">
        <div className="row g-5">
          {facts.map((fact, index) => (
            <div 
              key={index}
              className="col-sm-6 col-lg-3 text-center wow fadeIn" 
              data-wow-delay={fact.delay}
            >
              <i className={`fa ${fact.icon} fa-3x text-white mb-3`}></i>
              <h1 className="display-4 text-white">
                {inView ? (
                  <CountUp
                    end={fact.value}
                    duration={2}
                    separator=","
                    enableScrollSpy={false}
                  />
                ) : '0'}
              </h1>
              <span className="fs-5 text-white">{fact.label}</span>
              <hr className="bg-white w-25 mx-auto mb-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FactsSection