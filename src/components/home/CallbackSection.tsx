import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'

interface CallbackFormData {
  name: string
  email: string
  mobile: string
  subject: string
  message: string
}

const CallbackSection: React.FC = () => {
  const { t } = useTranslation()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<CallbackFormData>()

  const onSubmit = async (data: CallbackFormData) => {
    setIsSubmitting(true)
    setSubmitError(null)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Callback form submitted:', data)
      setSubmitSuccess(true)
      reset()
      setTimeout(() => setSubmitSuccess(false), 5000)
    } catch (error: any) {
      setSubmitError(error.message || 'Произошла ошибка')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container-fluid callback my-5 pt-5">
      <div className="container pt-5">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="bg-white border rounded p-4 p-sm-5 wow fadeInUp" data-wow-delay="0.5s">
              <div className="text-center mx-auto wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '600px' }}>
                <p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
                  {t('home.callback.title')}
                </p>
                <h1 className="display-5 mb-5">{t('home.callback.subtitle')}</h1>
              </div>

              {submitSuccess && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  Запрос успешно отправлен! Мы свяжемся с вами в ближайшее время.
                  <button type="button" className="btn-close" onClick={() => setSubmitSuccess(false)}></button>
                </div>
              )}

              {submitError && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                  {submitError}
                  <button type="button" className="btn-close" onClick={() => setSubmitError(null)}></button>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        id="callback-name"
                        placeholder={t('home.callback.name')}
                        {...register('name', { required: 'Имя обязательно' })}
                      />
                      <label htmlFor="callback-name">{t('home.callback.name')}</label>
                      {errors.name && (
                        <div className="invalid-feedback">{errors.name.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="form-floating">
                      <input
                        type="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        id="callback-email"
                        placeholder={t('home.callback.email')}
                        {...register('email', {
                          required: 'Email обязателен',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Неверный формат email'
                          }
                        })}
                      />
                      <label htmlFor="callback-email">{t('home.callback.email')}</label>
                      {errors.email && (
                        <div className="invalid-feedback">{errors.email.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="form-floating">
                      <input
                        type="tel"
                        className={`form-control ${errors.mobile ? 'is-invalid' : ''}`}
                        id="callback-mobile"
                        placeholder={t('home.callback.mobile')}
                        {...register('mobile', {
                          required: 'Телефон обязателен',
                          pattern: {
                            value: /^(\+7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/,
                            message: 'Неверный формат телефона'
                          }
                        })}
                      />
                      <label htmlFor="callback-mobile">{t('home.callback.mobile')}</label>
                      {errors.mobile && (
                        <div className="invalid-feedback">{errors.mobile.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="form-floating">
                      <input
                        type="text"
                        className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
                        id="callback-subject"
                        placeholder={t('home.callback.subject')}
                        {...register('subject', { required: 'Тема обязательна' })}
                      />
                      <label htmlFor="callback-subject">{t('home.callback.subject')}</label>
                      {errors.subject && (
                        <div className="invalid-feedback">{errors.subject.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                        id="callback-message"
                        placeholder={t('home.callback.message')}
                        style={{ height: '100px' }}
                        {...register('message', { required: 'Сообщение обязательно' })}
                      />
                      <label htmlFor="callback-message">{t('home.callback.message')}</label>
                      {errors.message && (
                        <div className="invalid-feedback">{errors.message.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="col-12 text-center">
                    <button
                      type="submit"
                      className="btn btn-primary w-100 py-3"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Отправка...
                        </>
                      ) : t('home.callback.submit')}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CallbackSection