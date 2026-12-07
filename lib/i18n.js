import messages from './translations.json';

export const languages = [
  { code: 'it', label: 'Italiano', flag: '/flags/it.png' },
  { code: 'en', label: 'English', flag: '/flags/en.png' },
  { code: 'de', label: 'Deutsch', flag: '/flags/de.png' },
];

export function isLocale(locale) {
  return languages.some(({ code }) => code === locale);
}

export function localePath(locale, path = '/') {
  return locale === 'it' ? path : `/${locale}${path === '/' ? '' : path}`;
}

export function localeAlternates(locale, path = '/') {
  return {
    canonical: localePath(locale, path),
    languages: Object.fromEntries(languages.map(({ code }) => [code, localePath(code, path)])),
  };
}

export function getTranslator(locale) {
  const index = locale === 'en' ? 0 : locale === 'de' ? 1 : -1;
  return (message) => Object.hasOwn(messages, message) ? (messages[message][index] ?? message) : message;
}
