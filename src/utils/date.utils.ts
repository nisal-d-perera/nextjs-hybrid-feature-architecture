export function formatDate(value: Date, locale = "en-US", timeZone = "UTC") {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone }).format(value);
}
