'use client';

import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import ru from './locales/ru.json';
import tj from './locales/tj.json';

const resources = {
  en: { translation: en },
  ru: { translation: ru },
  tj: { translation: tj },
};

// Initialize i18next
if (!i18next.isInitialized) {
  i18next
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: 'ru',
      supportedLngs: ['en', 'ru', 'tj'],
      detection: {
        order: ['localStorage', 'navigator'],
        caches: ['localStorage'],
      },
      interpolation: {
        escapeValue: false, // React already escapes values
      },
    });
}

export default i18next;
