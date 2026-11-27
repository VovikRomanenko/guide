import type messages from "../messages/en.json";
import type { Locale } from "./config";

/** en.json is the source of truth: t("…") keys are type-checked against it. */
declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
