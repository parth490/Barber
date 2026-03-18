import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpBackend from 'i18next-http-backend';

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'ar', 'ur', 'fr', 'hi', 'zh', 'es', 'ru', 'pt'],
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng'
    },
    interpolation: {
      escapeValue: false // React already escapes
    },
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json'
    },
    ns: ['common', 'navigation', 'home', 'Booking', 'Faq', 'About', 'Privacy', 'services', 'auth', 'profile', 'chatBox', 'commonBanner', 'contact', 'TopRated', 'SalonDetails', 'ReviewModal', 'StylistModal', 'Messages', 'Profile', 'SignUp', 'login'],
    defaultNS: 'common',
    react: {
      useSuspense: false  
    }
  });

export default i18n;
