const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 31_536_000],
  ["month", 2_592_000],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
];

/** Creating an Intl formatter is relatively costly — one per locale, reused. */
const formatters = new Map<string, Intl.RelativeTimeFormat>();

function formatter(locale: string) {
  let rtf = formatters.get(locale);
  if (!rtf) {
    rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    formatters.set(locale, rtf);
  }
  return rtf;
}

/** "5 minutes ago", "вчора", "hace 2 días" — in the UI language. */
export function timeAgo(timestamp: number, locale: string, now = Date.now()) {
  const rtf = formatter(locale);
  const seconds = (timestamp - now) / 1000;
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
  }
  return rtf.format(0, "second");
}
