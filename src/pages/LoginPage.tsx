import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store'
import { login, clearError } from '../store/authSlice'
import PageHeader from '../components/ui/PageHeader'

interface LoginFormData {
  login: string
  password: string
}

const LoginPage: React.FC = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch<AppDispatch>()
  const { isLoading, error, isAuthenticated } = useSelector((state: RootState) => state.auth)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormData>()

  useEffect(() => {
    if (location.state?.message) {
      setSuccessMessage(location.state.message)
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  useEffect(() => {
    return () => {
      dispatch(clearError())
    }
  }, [dispatch])

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/')
    }
  }, [isAuthenticated, navigate])

  const onSubmit = async (data: LoginFormData) => {
    dispatch(login(data))
  }

  return (
    <>
      <PageHeader 
        title={t('login.title')}
        breadcrumb={{
          home: t('nav.home'),
          pages: t('nav.login'),
          current: t('login.title')
        }}
      />
      
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="bg-white border rounded p-4 p-sm-5 wow fadeInUp" data-wow-delay="0.1s">
                <h3 className="text-center mb-4">{t('login.title')}</h3>

                {successMessage && (
                  <div className="alert alert-success">
                    {successMessage}
                  </div>
                )}

                {error && (
                  <div className="alert alert-danger">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="mb-3">
                    <label htmlFor="login" className="form-label">{t('login.form.login')}</label>
                    <input
                      type="text"
                      className={`form-control ${errors.login ? 'is-invalid' : ''}`}
                      id="login"
                      {...register('login', { 
                        required: t('login.errors.loginRequired') 
                      })}
                    />
                    {errors.login && (
                      <div className="invalid-feedback">{errors.login.message}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">{t('login.form.password')}</label>
                    <input
                      type="password"
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                      id="password"
                      {...register('password', { 
                        required: t('login.errors.passwordRequired') 
                      })}
                    />
                    {errors.password && (
                      <div className="invalid-feedback">{errors.password.message}</div>
                    )}
                  </div>

                  <div className="mb-3 text-end">
                    <Link to="/forgot-password">{t('login.form.forgotPassword')}</Link>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary w-100 py-2 mb-3"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        {t('login.form.submit')}...
                      </>
                    ) : t('login.form.submit')}
                  </button>

                  <div className="text-center">
                    <p className="mb-0">
                      {t('login.form.noAccount')}{' '}
                      <Link to="/register">{t('login.form.register')}</Link>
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

export default LoginPage