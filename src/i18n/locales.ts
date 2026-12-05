import translations from './additional-translations.json';

export const LANGUAGES = [
  { code: 'tr', name: 'Türkçe' },
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'de', name: 'Deutsch' },
  { code: 'ru', name: 'Русский' },
] as const;

export type Language = (typeof LANGUAGES)[number]['code'];
type AdditionalLanguage = Exclude<Language, 'tr' | 'en'>;

const additional: Record<AdditionalLanguage, Record<string, string>> = translations;

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.some(({ code }) => code === value);
}

export function translate(language: Language, tr: string, en: string): string {
  if (language === 'tr') return tr;
  if (language === 'en') return en;
  return additional[language][en] ?? en;
}

export function localizedText(tr: string, en: string): Record<Language, string> {
  return { tr, en, es: translate('es', tr, en), de: translate('de', tr, en), ru: translate('ru', tr, en) };
}

export function translateBundle<T extends object>(bundle: T, language: AdditionalLanguage): T {
  return Object.fromEntries(Object.entries(bundle).map(([key, value]) => [
    key,
    typeof value === 'string'
      ? translate(language, value, value)
      : translateBundle(value, language),
  ])) as T;
}
