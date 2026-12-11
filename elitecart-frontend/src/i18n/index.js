
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en.json'
import fr from './locales/fr.json'
import ar from './locales/ar.json'

const savedLanguage = localStorage.getItem('language') || 'fr'

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      ar: { translation: ar }
    },
    lng: savedLanguage,
    fallbackLng: 'fr',
    supportedLngs: ['fr', 'en', 'ar'],
    interpolation: {
      escapeValue: false
    },
    debug: false
  })

// Synchronisation automatique avec localStorage
window.addEventListener('storage', (event) => {
  if (event.key === 'language' && event.newValue) {
    i18n.changeLanguage(event.newValue)
  }
})

export default i18n
