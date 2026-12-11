
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import CountryFlag from 'react-country-flag'

import i18n from '../../i18n'

import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineShieldCheck
} from 'react-icons/hi'

import AuthLayout from './AuthLayout.jsx'
import { loginUser } from '../../features/auth/authSlice.js'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)

  const { t } = useTranslation()

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const { status } = useSelector((state) => state.auth)

  const currentLanguage = i18n.language?.split('-')[0]

  const onSubmit = async (formData) => {
    const result = await dispatch(loginUser(formData))

    if (loginUser.fulfilled.match(result)) {
      navigate(location.state?.from?.pathname || '/', {
        replace: true
      })
    }
  }

  const changeLanguage = (language) => {
    i18n.changeLanguage(language)
    localStorage.setItem('language', language)
  }

  const inputClass = `
    w-full rounded-xl border bg-white
    py-3.5 pl-11 pr-4 text-sm text-slate-800
    placeholder:text-slate-400
    outline-none transition-all duration-200
    focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10
  `

  const languages = [
    { code: 'ar', country: 'MA', label: 'Arabic' },
    { code: 'fr', country: 'FR', label: 'French' },
    { code: 'en', country: 'US', label: 'English' }
  ]

  return (
    <AuthLayout
      title={t('login.title')}
      subtitle={t('login.subtitle')}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
            {t('login.email')}
          </label>

          <div className="relative">
            <HiOutlineMail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder={t('login.emailPlaceholder')}
              className={`${inputClass} ${
                errors.email
                  ? 'border-red-400 focus:border-red-500'
                  : 'border-slate-200'
              }`}
              {...register('email', {
                required: t('login.emailRequired')
              })}
            />
          </div>

          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-semibold text-slate-700">
              {t('login.password')}
            </label>

            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-blue-600 transition-colors hover:text-orange-500"
            >
              {t('login.forgotPassword')}
            </Link>
          </div>

          <div className="relative">
            <HiOutlineLockClosed className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder={t('login.passwordPlaceholder')}
              className={`${inputClass} pr-12 ${
                errors.password
                  ? 'border-red-400 focus:border-red-500'
                  : 'border-slate-200'
              }`}
              {...register('password', {
                required: t('login.passwordRequired')
              })}
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-orange-500"
              aria-label={showPassword ? t('login.hidePassword') : t('login.showPassword')}
            >
              {showPassword ? (
                <HiOutlineEyeOff className="h-5 w-5" />
              ) : (
                <HiOutlineEye className="h-5 w-5" />
              )}
            </button>
          </div>

          {errors.password && (
            <p className="mt-1.5 text-xs font-medium text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Remember me */}
        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 accent-orange-500"
              {...register('rememberMe')}
            />
            {t('login.rememberMe')}
          </label>

          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <HiOutlineShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>Secure login</span>
          </div>
        </div>

        {/* Sign In */}
        <button
          type="submit"
          disabled={status === 'loading'}
          className="
            group relative w-full overflow-hidden rounded-xl
            bg-gradient-to-r from-orange-500 to-orange-600
            py-3.5 text-sm font-bold text-white
            shadow-lg shadow-orange-500/20
            transition-all duration-300
            hover:-translate-y-0.5 hover:from-orange-600 hover:to-orange-700
            hover:shadow-xl hover:shadow-orange-500/25
            disabled:cursor-not-allowed disabled:opacity-60
          "
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            {status === 'loading' ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                {t('login.signingIn')}
              </>
            ) : (
              t('login.signIn')
            )}
          </span>
        </button>
      </form>

      {/* Register + Language Flags */}
      <div className="mt-7 border-t border-slate-100 pt-6">
        <div className="flex items-center justify-between gap-3">

          <p className="text-sm text-slate-500">
            {t('login.noAccount')}{' '}
            <Link
              to="/register"
              className="font-bold text-blue-700 transition-colors hover:text-orange-500"
            >
              {t('login.createAccount')}
            </Link>
          </p>

          {/* Country flag icons */}
          <div className="flex items-center gap-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => changeLanguage(lang.code)}
                title={lang.label}
                aria-label={lang.label}
                aria-pressed={currentLanguage === lang.code}
                className={`
                  flex h-9 w-9 items-center justify-center
                  overflow-hidden rounded-full border-2
                  transition-all duration-200
                  hover:scale-110 hover:border-orange-400
                  ${
                    currentLanguage === lang.code
                      ? 'border-orange-500 bg-orange-50 shadow-md shadow-orange-500/15'
                      : 'border-slate-200 bg-white hover:shadow-sm'
                  }
                `}
              >
                <CountryFlag
                  countryCode={lang.country}
                  svg
                  style={{
                    width: '23px',
                    height: '23px',
                    borderRadius: '50%',
                    objectFit: 'cover'
                  }}
                />
              </button>
            ))}
          </div>

        </div>
      </div>
    </AuthLayout>
  )
}
