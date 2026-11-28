import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from "next/headers";
import { isLocale, LOCALE_COOKIE } from "./config";
import { fromAcceptLanguage } from "./detect";
import { MESSAGES } from "./messages";

/**
 * Locale = saved choice (cookie) → browser language → English.
 * Messages come from MESSAGES — the same source ContentLocale uses on the client.
 */
export default getRequestConfig(async () => {
  const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
  const locale = isLocale(saved) ? saved : fromAcceptLanguage((await headers()).get("accept-language"));

  return { locale, messages: MESSAGES[locale] };
});
