import React from 'react';
import { act, render, screen } from '@testing-library/react';
import { useUiTranslation } from './useUiTranslation';
import { getInitialLanguage, LANGUAGE_STORAGE_KEY } from './language';
import i18n from './index';
import uiZh from './translation/ui.zh-CN.json';

describe('Bruno interface language', () => {
  afterEach(async () => {
    await act(async () => {
      await i18n.changeLanguage('en');
    });
    localStorage.clear();
    jest.restoreAllMocks();
  });

  test('defaults to simplified Chinese on a Chinese system', () => {
    localStorage.clear();
    jest.spyOn(navigator, 'language', 'get').mockReturnValue('zh-CN');
    expect(getInitialLanguage()).toBe('zh-CN');
  });

  test('respects a saved English preference on a Chinese system', () => {
    jest.spyOn(navigator, 'language', 'get').mockReturnValue('zh-CN');
    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'en');
    expect(getInitialLanguage()).toBe('en');
  });

  test('switches localized labels and persists the selection', async () => {
    const options = { ns: 'ui', keySeparator: false, defaultValue: 'Send' };
    await i18n.changeLanguage('zh-CN');
    expect(i18n.t('Send', options)).toBe('发送');
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('zh-CN');
    expect(document.documentElement.lang).toBe('zh-CN');
    await i18n.changeLanguage('en');
    expect(i18n.t('Send', options)).toBe('Send');
  });

  test('updates mounted UI immediately when the language changes', async () => {
    await i18n.changeLanguage('en');
    const SendLabel = () => {
      const uiText = useUiTranslation();
      return <button>{uiText('Send')}</button>;
    };
    render(<SendLabel />);
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument();
    await act(async () => {
      await i18n.changeLanguage('zh-CN');
    });
    expect(screen.getByRole('button', { name: '发送' })).toBeInTheDocument();
  });

  test('translation map contains the primary HTTP tabs', () => {
    for (const label of ['Params', 'Headers', 'Body', 'Auth', 'Vars', 'Script', 'Tests', 'Response']) {
      expect(uiZh[label]).toMatch(/[\u4e00-\u9fff]/);
    }
  });
});
