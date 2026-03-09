import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import PageHeader from '../components/ui/PageHeader'

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

const ContactPage: React.FC = () => {
  const { t } = useTranslation()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormData>()

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Contact form:', data)
      setSubmitSuccess(true)
      reset()
      setTimeout(() => setSubmitSuccess(false), 5000)
    } catch (error) {
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <PageHeader 
        title={t('contact.title')}
        breadcrumb={{
          home: t('nav.home'),
          pages: t('nav.contact'),
          current: t('contact.title')
        }}
      />
      
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
              <p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
                {t('contact.title')}
              </p>
              <h1 className="display-5 mb-4">{t('contact.form.title')}</h1>
              
              {submitSuccess && (
                <div className="alert alert-success mb-4">
                  Сообщение отправлено! Мы свяжемся с вами скоро.
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        id="name"
                        placeholder={t('contact.form.name')}
                        {...register('name', { required: 'Имя обязательно' })}
                      />
                      <label htmlFor="name">{t('contact.form.name')}</label>
                      {errors.name && (
                        <div className="invalid-feedback">{errors.name.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        id="email"
                        placeholder={t('contact.form.email')}
                        {...register('email', {
                          required: 'Email обязателен',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Неверный формат email'
                          }
                        })}
                      />
                      <label htmlFor="email">{t('contact.form.email')}</label>
                      {errors.email && (
                        <div className="invalid-feedback">{errors.email.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating">
                      <input
                        type="text"
                        className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
                        id="subject"
                        placeholder={t('contact.form.subject')}
                        {...register('subject', { required: 'Тема обязательна' })}
                      />
                      <label htmlFor="subject">{t('contact.form.subject')}</label>
                      {errors.subject && (
                        <div className="invalid-feedback">{errors.subject.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                        id="message"
                        placeholder={t('contact.form.message')}
                        style={{ height: '150px' }}
                        {...register('message', { required: 'Сообщение обязательно' })}
                      />
                      <label htmlFor="message">{t('contact.form.message')}</label>
                      {errors.message && (
                        <div className="invalid-feedback">{errors.message.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <button 
                      className="btn btn-primary py-3 px-5" 
                      type="submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Отправка...' : t('contact.form.send')}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s" style={{ minHeight: '450px' }}>
              <div className="position-relative rounded overflow-hidden h-100">
                <iframe 
                  className="position-relative w-100 h-100"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3001156.4288297426!2d-78.01371936852176!3d42.72876761954724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4ccc4bf0f123a5a9%3A0xddcfc6c1de189567!2sNew%20York%2C%20USA!5e0!3m2!1sen!2sbd!4v1603794290143!5m2!1sen!2sbd"
                  style={{ minHeight: '450px', border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ContactPage