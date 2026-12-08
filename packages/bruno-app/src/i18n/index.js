import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translationEn from './translation/en.json';
import translationZh from './translation/zh-CN.json';
import uiZh from './translation/ui.zh-CN.json';
import { getInitialLanguage, LANGUAGE_STORAGE_KEY, SUPPORTED_LANGUAGES } from './language';

const resources = {
  'en': { translation: translationEn, ui: {} },
  'zh-CN': { translation: translationZh, ui: uiZh }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getInitialLanguage(),
    fallbackLng: 'en',
    supportedLngs: SUPPORTED_LANGUAGES,
    ns: ['translation', 'ui'],
    defaultNS: 'translation',
    interpolation: { escapeValue: false }
  });

i18n.on('languageChanged', (language) => {
  try {
    globalThis.localStorage?.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // The locale still works for this session when storage is unavailable.
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = language;
  }
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.language || 'en';
}

export default i18n;
