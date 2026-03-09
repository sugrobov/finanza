import React from 'react'
import { useTranslation } from 'react-i18next'

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation()

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng)
  }

  return (
    <div className="btn-group" role="group">
      <button
        type="button"
        className={`btn btn-sm ${i18n.language === 'ru' ? 'btn-primary' : 'btn-outline-primary'}`}
        onClick={() => changeLanguage('ru')}
      >
        RU
      </button>
      <button
        type="button"
        className={`btn btn-sm ${i18n.language === 'en' ? 'btn-primary' : 'btn-outline-primary'}`}
        onClick={() => changeLanguage('en')}
      >
        EN
      </button>
    </div>
  )
}

export default LanguageSwitcher