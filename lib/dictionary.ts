import 'server-only';
import type { Locale } from '@/i18n.config';

export const getDictionary = async (
  locale: Locale,
  namespace?: keyof typeof import('@/shared/constants/i18n/pt').pt
) => {
  const dictionaries = {
    pt: () => import('@/shared/constants/i18n/pt').then((module) => module.pt),
    en: () => import('@/shared/constants/i18n/en').then((module) => module.en),
  };

  const loadDictionary = dictionaries[locale] || dictionaries.pt;
  const dictionary = await loadDictionary();

  if (namespace) {
    return dictionary[namespace];
  }
  
  return dictionary;
};
