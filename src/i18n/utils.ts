import en from './en.json';
import es from './es.json';

/** Languages the site supports, with the label shown in the language switcher. */
export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'es';

export const locales = Object.keys(languages) as Lang[];

/** Every translation key, taken from the Spanish file (the source of truth). */
export type UIKey = keyof typeof es;

// `satisfies` makes TypeScript fail the build if en.json is missing a key from es.json.
const ui = { es, en } satisfies Record<Lang, Record<UIKey, string>>;

/** Narrows Astro's `currentLocale` (a plain string) to one of our languages. */
export function getLang(locale: string | undefined): Lang {
  return locales.includes(locale as Lang) ? (locale as Lang) : defaultLang;
}

/** Returns a `t(key)` function bound to one language. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key];
  };
}

/** Formats a "YYYY-MM" string as a short month and year: "jun 2025" (es) or "Jun 2025" (en). */
export function formatMonth(yearMonth: string, lang: Lang): string {
  const [year, month] = yearMonth.split('-').map(Number);
  // Day 1 at noon UTC, and format in UTC, so no time zone can push it into another month
  const date = new Date(Date.UTC(year, month - 1, 1, 12));
  return new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}
