import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store'
import { forgotPassword, clearError } from '../store/authSlice' // Теперь импорт работает
import PageHeader from '../components/ui/PageHeader'

interface ForgotPasswordFormData {
  email: string
}

const ForgotPasswordPage: React.FC = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch<AppDispatch>()
  const { isLoading, error } = useSelector((state: RootState) => state.auth)
  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ForgotPasswordFormData>()

  const onSubmit = async (data: ForgotPasswordFormData) => {
    const resultAction = await dispatch(forgotPassword(data.email))
    
    if (forgotPassword.fulfilled.match(resultAction)) {
      setSuccess(true)
    }
  }

  return (
    <>
      <PageHeader 
        title={t('forgotPassword.title')}
        breadcrumb={{
          home: t('nav.home'),
          pages: t('nav.login'),
          current: t('forgotPassword.title')
        }}
      />
      
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="bg-white border rounded p-4 p-sm-5 wow fadeInUp" data-wow-delay="0.1s">
                <h3 className="text-center mb-4">{t('forgotPassword.title')}</h3>

                {success ? (
                  <div className="alert alert-success text-center">
                    Инструкции по восстановлению пароля отправлены на ваш email
                  </div>
                ) : (
                  <>
                    {error && (
                      <div className="alert alert-danger">
                        {error}
                      </div>
                    )}

                    <p className="text-muted mb-4">
                      Введите ваш email, и мы отправим вам инструкции по восстановлению пароля.
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className="mb-3">
                        <label htmlFor="email" className="form-label">{t('forgotPassword.form.email')}</label>
                        <input
                          type="email"
                          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                          id="email"
                          {...register('email', { 
                            required: 'Email обязателен',
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: 'Неверный формат email'
                            }
                          })}
                        />
                        {errors.email && (
                          <div className="invalid-feedback">{errors.email.message}</div>
                        )}
                      </div>

                      <button 
                        type="submit" 
                        className="btn btn-primary w-100 py-2 mb-3"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            {t('forgotPassword.form.submit')}...
                          </>
                        ) : t('forgotPassword.form.submit')}
                      </button>

                      <div className="text-center">
                        <Link to="/login">{t('forgotPassword.form.back')}</Link>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ForgotPasswordPage