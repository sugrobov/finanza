import React from 'react'

interface SectionTitleProps {
  subtitle: string
  title: string
  className?: string
}

const SectionTitle: React.FC<SectionTitleProps> = ({ subtitle, title, className = '' }) => {
  return (
    <div 
      className={`text-center mx-auto wow fadeInUp ${className}`} 
      data-wow-delay="0.1s" 
      style={{ maxWidth: '600px' }}
    >
      <p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
        {subtitle}
      </p>
      <h1 className="display-5 mb-5">{title}</h1>
    </div>
  )
}

export default SectionTitle