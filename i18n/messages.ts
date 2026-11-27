import en from "@/messages/en.json";
import uk from "@/messages/uk.json";
import es from "@/messages/es.json";
import de from "@/messages/de.json";
import type { Locale } from "./config";

/** All UI strings on the client (~8 KB) — a page can switch to the guide's language without a request. */
export const MESSAGES: Record<Locale, typeof en> = { en, uk, es, de };
