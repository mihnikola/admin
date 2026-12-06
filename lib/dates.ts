import { language } from "./languages";

/**
 * Date labels for the admin UI without relying on Intl locale data (Hermes ships few locales).
 * `code` is the localization code (see lib/languages).
 */

export const monthShort = (value: Date | string | number, code: string) =>
  language(code).monthsShort[new Date(value).getMonth()];

export const weekdayLong = (value: Date | string | number, code: string) =>
  language(code).weekdays[new Date(value).getDay()];

/** "ponedeljak, 7. dec" / "Monday, Dec 7" / "Montag, 7. Dez." … */
export const longDayLabel = (value: Date | string | number, code: string) => {
  const d = new Date(value);
  const l = language(code);
  return l.dayLabel(l.weekdays[d.getDay()], d.getDate(), l.monthsShort[d.getMonth()]);
};

/** "7. decembar 2026." / "December 7, 2026" / "7 декабря 2026" … */
export const fullDateLabel = (value: Date | string | number, code: string) => {
  const d = new Date(value);
  const l = language(code);
  return l.fullDate(d.getDate(), (l.monthsGenitive ?? l.months)[d.getMonth()], d.getFullYear());
};

/** "14:50" in local time. */
export const timeLabel = (value: Date | string | number) => {
  const d = new Date(value);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};
