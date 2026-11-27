export const LOCALES = ["en", "uk", "es", "de"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Names shown in the switcher, each in its own language. */
export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  uk: "Українська",
  es: "Español",
  de: "Deutsch",
};

export const isLocale = (v: unknown): v is Locale => LOCALES.includes(v as Locale);

/** A language code from the model ("uk", "UK", "uk-UA") → our locale; unsupported → the default. */
export function toLocale(code: unknown): Locale {
  const short = typeof code === "string" ? code.trim().slice(0, 2).toLowerCase() : "";
  return isLocale(short) ? short : DEFAULT_LOCALE;
}
