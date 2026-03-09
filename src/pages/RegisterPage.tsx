import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '../store'
import { register as registerAction } from '../store/authSlice'
import PageHeader from '../components/ui/PageHeader'

interface RegisterFormData {
  name: string
  email: string
  password: string
  confirmPassword: string
}

const RegisterPage: React.FC = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<RegisterFormData>()

  const password = watch('password')

  const onSubmit = async (data: RegisterFormData) => {
    setIsSubmitting(true)
    setServerError(null)
    
    try {
      const resultAction = await dispatch(registerAction({
        name: data.name,
        email: data.email,
        password: data.password
      }))

      if (registerAction.fulfilled.match(resultAction)) {
        navigate('/login', { 
          state: { message: 'Регистрация успешна. Теперь вы можете войти.' }
        })
      } else if (registerAction.rejected.match(resultAction)) {
        setServerError(resultAction.payload as string)
      }
    } catch (error: any) {
      setServerError(error.message || 'Произошла ошибка')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <PageHeader 
        title={t('register.title')}
        breadcrumb={{
          home: t('nav.home'),
          pages: t('nav.register'),
          current: t('register.title')
        }}
      />
      
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="bg-white border rounded p-4 p-sm-5 wow fadeInUp" data-wow-delay="0.1s">
                <h3 className="text-center mb-4">{t('register.title')}</h3>

                {serverError && (
                  <div className="alert alert-danger">
                    {serverError}
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">{t('register.form.name')}</label>
                    <input
                      type="text"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      id="name"
                      {...register('name', { 
                        required: t('register.errors.nameRequired') 
                      })}
                    />
                    {errors.name && (
                      <div className="invalid-feedback">{errors.name.message}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">{t('register.form.email')}</label>
                    <input
                      type="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      id="email"
                      {...register('email', { 
                        required: t('register.errors.emailRequired'),
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: t('register.errors.emailInvalid')
                        }
                      })}
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email.message}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">{t('register.form.password')}</label>
                    <input
                      type="password"
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                      id="password"
                      {...register('password', { 
                        required: t('register.errors.passwordRequired'),
                        minLength: {
                          value: 6,
                          message: t('register.errors.passwordMin')
                        },
                        pattern: {
                          value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
                          message: 'Пароль должен содержать заглавные, строчные буквы, цифры и спецсимволы'
                        }
                      })}
                    />
                    {errors.password && (
                      <div className="invalid-feedback">{errors.password.message}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label">{t('register.form.confirmPassword')}</label>
                    <input
                      type="password"
                      className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                      id="confirmPassword"
                      {...register('confirmPassword', { 
                        required: t('register.errors.confirmRequired'),
                        validate: value => value === password || (t('register.errors.passwordsNotMatch') as string)
                      })}
                    />
                    {errors.confirmPassword && (
                      <div className="invalid-feedback">{errors.confirmPassword.message}</div>
                    )}
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary w-100 py-2 mb-3"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        {t('register.form.submit')}...
                      </>
                    ) : t('register.form.submit')}
                  </button>

                  <div className="text-center">
                    <p className="mb-0">
                      {t('register.form.haveAccount')}{' '}
                      <Link to="/login">{t('register.form.login')}</Link>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default RegisterPage