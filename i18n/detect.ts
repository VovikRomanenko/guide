import { DEFAULT_LOCALE, isLocale, type Locale } from "./config";

/** "uk-UA,uk;q=0.9,en;q=0.8" → first supported language, else the default. */
export function fromAcceptLanguage(header: string | null): Locale {
  const codes = (header ?? "")
    .split(",")
    .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase());
  return codes.find(isLocale) ?? DEFAULT_LOCALE;
}
