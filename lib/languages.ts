/**
 * App languages: one place for everything language-specific that is not a UI string
 * (strings live in helpers/*-locale.js). No Intl dependency for names (Hermes ships few locales).
 *
 * The backend only knows "sr" and "en" (its Language collection, push texts, service names
 * nameLocal/nameEn), so every other app language talks to the server as "en".
 */
export type LanguageCode = "sr" | "en" | "de" | "es" | "it" | "ru" | "el";

type LanguageDef = {
  code: LanguageCode;
  /** Name of the language in that language (shown in the picker). */
  native: string;
  /** BCP-47 tag for the few Intl calls (date pickers). */
  intl: string;
  /** "Monday, 7 Dec" style connector word before a time: "at 14:00". */
  at: string;
  /** Thousands separator for prices. */
  thousands: string;
  months: string[];
  /** Month in a full date ("7 декабря 2026"); defaults to `months`. */
  monthsGenitive?: string[];
  monthsShort: string[];
  weekdays: string[];
  weekdaysShort: string[];
  /** Full date without weekday. */
  fullDate: (day: number, month: string, year: number) => string;
  /** Weekday + short date, e.g. "Montag, 7. Dez." */
  dayLabel: (weekday: string, day: number, monthShort: string) => string;
};

export const LANGUAGES: LanguageDef[] = [
  {
    code: "sr",
    native: "Srpski",
    intl: "sr-Latn-RS",
    at: "u",
    thousands: ".",
    months: ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"],
    monthsShort: ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "avg", "sep", "okt", "nov", "dec"],
    weekdays: ["nedelja", "ponedeljak", "utorak", "sreda", "četvrtak", "petak", "subota"],
    weekdaysShort: ["Ned", "Pon", "Uto", "Sre", "Čet", "Pet", "Sub"],
    fullDate: (d, m, y) => `${d}. ${m} ${y}.`,
    dayLabel: (w, d, m) => `${w}, ${d}. ${m}`,
  },
  {
    code: "en",
    native: "English",
    intl: "en-GB",
    at: "at",
    thousands: ",",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    weekdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    weekdaysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    fullDate: (d, m, y) => `${m} ${d}, ${y}`,
    dayLabel: (w, d, m) => `${w}, ${m} ${d}`,
  },
  {
    code: "de",
    native: "Deutsch",
    intl: "de-DE",
    at: "um",
    thousands: ".",
    months: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
    monthsShort: ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sep.", "Okt.", "Nov.", "Dez."],
    weekdays: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
    weekdaysShort: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
    fullDate: (d, m, y) => `${d}. ${m} ${y}`,
    dayLabel: (w, d, m) => `${w}, ${d}. ${m}`,
  },
  {
    code: "es",
    native: "Español",
    intl: "es-ES",
    at: "a las",
    thousands: ".",
    months: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
    monthsShort: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"],
    weekdays: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
    weekdaysShort: ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"],
    fullDate: (d, m, y) => `${d} de ${m} de ${y}`,
    dayLabel: (w, d, m) => `${w}, ${d} ${m}`,
  },
  {
    code: "it",
    native: "Italiano",
    intl: "it-IT",
    at: "alle",
    thousands: ".",
    months: ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
    monthsShort: ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"],
    weekdays: ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"],
    weekdaysShort: ["dom", "lun", "mar", "mer", "gio", "ven", "sab"],
    fullDate: (d, m, y) => `${d} ${m} ${y}`,
    dayLabel: (w, d, m) => `${w} ${d} ${m}`,
  },
  {
    code: "ru",
    native: "Русский",
    intl: "ru-RU",
    at: "в",
    thousands: " ",
    months: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
    monthsGenitive: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
    monthsShort: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
    weekdays: ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"],
    weekdaysShort: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
    fullDate: (d, m, y) => `${d} ${m} ${y}`,
    dayLabel: (w, d, m) => `${w}, ${d} ${m}`,
  },
  {
    code: "el",
    native: "Ελληνικά",
    intl: "el-GR",
    at: "στις",
    thousands: ".",
    months: ["Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάιος", "Ιούνιος", "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"],
    monthsGenitive: ["Ιανουαρίου", "Φεβρουαρίου", "Μαρτίου", "Απριλίου", "Μαΐου", "Ιουνίου", "Ιουλίου", "Αυγούστου", "Σεπτεμβρίου", "Οκτωβρίου", "Νοεμβρίου", "Δεκεμβρίου"],
    monthsShort: ["Ιαν", "Φεβ", "Μαρ", "Απρ", "Μαΐ", "Ιουν", "Ιουλ", "Αυγ", "Σεπ", "Οκτ", "Νοε", "Δεκ"],
    weekdays: ["Κυριακή", "Δευτέρα", "Τρίτη", "Τετάρτη", "Πέμπτη", "Παρασκευή", "Σάββατο"],
    weekdaysShort: ["Κυρ", "Δευ", "Τρί", "Τετ", "Πέμ", "Παρ", "Σάβ"],
    fullDate: (d, m, y) => `${d} ${m} ${y}`,
    dayLabel: (w, d, m) => `${w}, ${d} ${m}`,
  },
];

export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code);

/** Definition for a code; unknown codes fall back to Serbian (the app default). */
export const language = (code?: string | null): LanguageDef =>
  LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];

export const isLanguageCode = (code?: string | null): code is LanguageCode =>
  !!code && (LANGUAGE_CODES as string[]).includes(code);

/** What the backend understands: "sr" stays, everything else is "en". */
export const serverLanguage = (code?: string | null): "sr" | "en" => (code === "sr" || !code ? "sr" : "en");

/** Name from the API ({ nameLocal, nameEn }) in the app language: Serbian → local, others → English. */
export const apiName = (name: { nameLocal?: string; nameEn?: string } | null | undefined, code?: string | null) =>
  serverLanguage(code) === "sr" ? name?.nameLocal : name?.nameEn;
