export const LANGUAGE_STORAGE_KEY = 'bruno.ui-language';
export const SUPPORTED_LANGUAGES = ['en', 'zh-CN'];

export const getInitialLanguage = () => {
  try {
    const saved = globalThis.localStorage?.getItem(LANGUAGE_STORAGE_KEY);
    if (SUPPORTED_LANGUAGES.includes(saved)) {
      return saved;
    }
  } catch {
    // Fall back to the system language when storage is unavailable.
  }

  const systemLanguage = globalThis.navigator?.language || 'en';
  return /^zh(?:-(?:CN|SG|Hans)(?:-|$)|$)/i.test(systemLanguage) ? 'zh-CN' : 'en';
};
