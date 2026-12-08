import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from './index';

// Only call this with application-owned UI copy, never request or collection data.
export const useUiTranslation = () => {
  const { t } = useTranslation('ui', { i18n, useSuspense: false });
  return useCallback((label) => typeof label === 'string' && label ? t(label, { keySeparator: false, nsSeparator: false, defaultValue: label }) : label, [t]);
};
