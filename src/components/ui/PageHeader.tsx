import React from 'react'
import { Link } from 'react-router-dom'

interface PageHeaderProps {
  title: string
  breadcrumb: {
    home: string
    pages: string
    current: string
  }
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, breadcrumb }) => {
  return (
    <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
      <div className="container">
        <h1 className="display-3 mb-4 animated slideInDown">{title}</h1>
        <nav aria-label="breadcrumb animated slideInDown">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/">{breadcrumb.home}</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to="/#">{breadcrumb.pages}</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {breadcrumb.current}
            </li>
          </ol>
        </nav>
      </div>
    </div>
  )
}

export default PageHeader