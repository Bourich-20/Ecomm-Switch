
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import CountryFlag from 'react-country-flag'

import i18n from '../../i18n'

import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineUser,
  HiOutlinePhone,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineShieldCheck
} from 'react-icons/hi'

import AuthLayout from './AuthLayout.jsx'
import { registerUser } from '../../features/auth/authSlice.js'

export default function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const { t } = useTranslation()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm()

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { status } = useSelector((state) => state.auth)

  const password = watch('password')
  const currentLanguage = i18n.language?.split('-')[0]

  const languages = [
    { code: 'ar', country: 'MA', label: 'Arabic' },
    { code: 'fr', country: 'FR', label: 'French' },
    { code: 'en', country: 'US', label: 'English' }
  ]

  const changeLanguage = (language) => {
    i18n.changeLanguage(language)
    localStorage.setItem('language', language)
  }

  const onSubmit = async (formData) => {
    const result = await dispatch(registerUser(formData))

    if (registerUser.fulfilled.match(result)) {
      navigate('/login')
    }
  }

  const inputClass = `
    w-full rounded-xl border border-stone-200 bg-white
    py-3.5 pl-11 pr-4 text-sm text-stone-800
    placeholder:text-stone-400
    outline-none transition-all duration-200
    focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10
  `

  const labelClass = `
    mb-2 block text-sm font-semibold text-stone-700
  `

  const errorClass = 'mt-1.5 text-xs font-medium text-red-500'

  return (
    <AuthLayout
      title={t('register.title')}
      subtitle={t('register.subtitle')}
    >
      <div dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>

        {/* Brand identity */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-600 shadow-lg shadow-orange-500/20">
            <HiOutlineShieldCheck className="h-7 w-7 text-white" />
          </div>

          <h2 className="text-xl font-extrabold tracking-wide text-stone-800">
            Soltane <span className="text-orange-600">Decoration</span>
          </h2>

          <p className="mt-1 text-xs text-stone-400">
            {t('register.brandSubtitle')}
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >

          {/* First name and Last name */}
          <div className="grid grid-cols-2 gap-3">

            <div>
              <label htmlFor="firstName" className={labelClass}>
                {t('register.firstName')}
              </label>

              <div className="relative">
                <HiOutlineUser className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-orange-400" />

                <input
                  id="firstName"
                  type="text"
                  autoComplete="given-name"
                  placeholder={t('register.firstNamePlaceholder')}
                  className={`${inputClass} ${errors.firstName ? 'border-red-400' : ''}`}
                  {...register('firstName', {
                    required: t('register.required')
                  })}
                />
              </div>

              {errors.firstName && (
                <p className={errorClass}>
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="lastName" className={labelClass}>
                {t('register.lastName')}
              </label>

              <input
                id="lastName"
                type="text"
                autoComplete="family-name"
                placeholder={t('register.lastNamePlaceholder')}
                className={`${inputClass} !pl-4 ${errors.lastName ? 'border-red-400' : ''}`}
                {...register('lastName', {
                  required: t('register.required')
                })}
              />

              {errors.lastName && (
                <p className={errorClass}>
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={labelClass}>
              {t('register.email')}
            </label>

            <div className="relative">
              <HiOutlineMail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-orange-400" />

              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder={t('register.emailPlaceholder')}
                className={`${inputClass} ${errors.email ? 'border-red-400' : ''}`}
                {...register('email', {
                  required: t('register.emailRequired'),
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: t('register.invalidEmail')
                  }
                })}
              />
            </div>

            {errors.email && (
              <p className={errorClass}>
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phoneNumber" className={labelClass}>
              {t('register.phone')}
            </label>

            <div className="relative">
              <HiOutlinePhone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-orange-400" />

              <input
                id="phoneNumber"
                type="tel"
                autoComplete="tel"
                placeholder={t('register.phonePlaceholder')}
                className={inputClass}
                {...register('phoneNumber')}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className={labelClass}>
              {t('register.password')}
            </label>

            <div className="relative">
              <HiOutlineLockClosed className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-orange-400" />

              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder={t('register.passwordPlaceholder')}
                className={`${inputClass} !pr-12 ${errors.password ? 'border-red-400' : ''}`}
                {...register('password', {
                  required: t('register.passwordRequired'),
                  minLength: {
                    value: 8,
                    message: t('register.passwordLength')
                  },
                  pattern: {
                    value: /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z]).*$/,
                    message: t('register.passwordPattern')
                  }
                })}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 transition-colors hover:text-orange-600"
                aria-label={t('register.togglePassword')}
              >
                {showPassword ? (
                  <HiOutlineEyeOff className="h-5 w-5" />
                ) : (
                  <HiOutlineEye className="h-5 w-5" />
                )}
              </button>
            </div>

            {errors.password && (
              <p className={errorClass}>
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className={labelClass}>
              {t('register.confirmPassword')}
            </label>

            <div className="relative">
              <HiOutlineLockClosed className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-orange-400" />

              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder={t('register.confirmPasswordPlaceholder')}
                className={`${inputClass} !pr-12 ${errors.confirmPassword ? 'border-red-400' : ''}`}
                {...register('confirmPassword', {
                  required: t('register.confirmRequired'),
                  validate: (value) =>
                    value === password || t('register.passwordMismatch')
                })}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 transition-colors hover:text-orange-600"
                aria-label={t('register.togglePassword')}
              >
                {showConfirmPassword ? (
                  <HiOutlineEyeOff className="h-5 w-5" />
                ) : (
                  <HiOutlineEye className="h-5 w-5" />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className={errorClass}>
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status === 'loading'}
            className="
              group relative mt-2 w-full overflow-hidden rounded-xl
              bg-gradient-to-r from-orange-500 to-amber-600
              py-3.5 text-sm font-bold text-white
              shadow-lg shadow-orange-500/20
              transition-all duration-300
              hover:-translate-y-0.5 hover:from-orange-600 hover:to-amber-700
              hover:shadow-xl hover:shadow-orange-500/25
              disabled:cursor-not-allowed disabled:opacity-60
            "
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {status === 'loading' ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  {t('register.creating')}
                </>
              ) : (
                t('register.createAccount')
              )}
            </span>
          </button>

          {/* Security message */}
          <div className="flex items-center justify-center gap-2 text-xs text-stone-400">
            <HiOutlineShieldCheck className="h-4 w-4 text-emerald-500" />
            {t('register.secureMessage')}
          </div>

        </form>

        {/* Login + Language Selector */}
        <div className="mt-6 border-t border-stone-100 pt-5">
          <div className="flex items-center justify-between gap-2">

            <p className="text-sm text-stone-500">
              {t('register.haveAccount')}{' '}
              <Link
                to="/login"
                className="font-bold text-orange-600 transition-colors hover:text-orange-700"
              >
                {t('register.signIn')}
              </Link>
            </p>

            {/* Country Flags */}
            <div className="flex shrink-0 items-center gap-1.5">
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
                    bg-white p-0.5 transition-all duration-200
                    hover:scale-110 hover:shadow-md
                    ${
                      currentLanguage === lang.code
                        ? 'border-orange-500 shadow-md shadow-orange-500/20'
                        : 'border-stone-200 hover:border-orange-400'
                    }
                  `}
                >
                  <CountryFlag
                    countryCode={lang.country}
                    svg
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      objectFit: 'cover'
                    }}
                  />
                </button>
              ))}
            </div>

          </div>
        </div>
      </div>
    </AuthLayout>
  )
}
