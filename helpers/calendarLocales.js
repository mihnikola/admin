import { LocaleConfig } from "react-native-calendars";
import {
  dayNamesEng,
  dayNamesShortEng,
  monthNamesEng,
} from "./locale-calendar-en";
import {
  dayNamesRs,
  dayNamesShortRs,
  monthNamesRs,
} from "./locale-calendar-rs";
import { LANGUAGES } from "@/lib/languages";

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export const calendarLocales = (defaultLocaleCode) => {
  LocaleConfig.locales["en"] = {
    monthNames: monthNamesEng,
    dayNames: dayNamesEng,
    dayNamesShort: dayNamesShortEng,
  };

  LocaleConfig.locales["sr"] = {
    monthNames: monthNamesRs,
    dayNames: dayNamesRs,
    dayNamesShort: dayNamesShortRs,
  };

  LANGUAGES.filter((l) => l.code !== "sr" && l.code !== "en").forEach((l) => {
    LocaleConfig.locales[l.code] = {
      monthNames: l.months.map(cap),
      monthNamesShort: l.monthsShort,
      dayNames: l.weekdays,
      dayNamesShort: l.weekdaysShort,
    };
  });

  LocaleConfig.defaultLocale = defaultLocaleCode;
};
