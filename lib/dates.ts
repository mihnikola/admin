/**
 * Date labels for the admin UI without relying on Intl locale data (Hermes ships few locales).
 * `code` is the localization code: "sr" | "en".
 */
const MONTHS = {
  sr: ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "avg", "sep", "okt", "nov", "dec"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
const WEEKDAYS = {
  sr: ["nedelja", "ponedeljak", "utorak", "sreda", "četvrtak", "petak", "subota"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};

type Code = keyof typeof MONTHS;
const pick = (code: string): Code => (code === "en" ? "en" : "sr");

export const monthShort = (value: Date | string | number, code: string) =>
  MONTHS[pick(code)][new Date(value).getMonth()];

export const weekdayLong = (value: Date | string | number, code: string) =>
  WEEKDAYS[pick(code)][new Date(value).getDay()];

/** "ponedeljak, 7. dec" / "Monday, Dec 7". */
export const longDayLabel = (value: Date | string | number, code: string) => {
  const d = new Date(value);
  const c = pick(code);
  return c === "en"
    ? `${WEEKDAYS.en[d.getDay()]}, ${MONTHS.en[d.getMonth()]} ${d.getDate()}`
    : `${WEEKDAYS.sr[d.getDay()]}, ${d.getDate()}. ${MONTHS.sr[d.getMonth()]}`;
};

/** "14:50" in local time. */
export const timeLabel = (value: Date | string | number) => {
  const d = new Date(value);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};
