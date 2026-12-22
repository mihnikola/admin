import { DE_LOCALIZATION } from "./de-locale";
import { EL_LOCALIZATION } from "./el-locale";
import { ENG_LOCALIZATION } from "./en-locale";
import { ES_LOCALIZATION } from "./es-locale";
import { IT_LOCALIZATION } from "./it-locale";
import { RU_LOCALIZATION } from "./ru-locale";
import { SRB_LOCALIZATION } from "./srb-locale";

/** Deep merge: `over` wins; any key it lacks comes from `base` (so a missing translation never crashes). */
const withFallback = (base, over) => {
  const out = { ...base };
  Object.keys(over).forEach((key) => {
    const b = base[key];
    const o = over[key];
    out[key] =
      b && o && typeof b === "object" && typeof o === "object" && !Array.isArray(o) ? withFallback(b, o) : o;
  });
  return out;
};

/** UI strings per language code (lib/languages lists the codes). */
export const LOCALES = {
  sr: SRB_LOCALIZATION,
  en: ENG_LOCALIZATION,
  de: withFallback(ENG_LOCALIZATION, DE_LOCALIZATION),
  es: withFallback(ENG_LOCALIZATION, ES_LOCALIZATION),
  it: withFallback(ENG_LOCALIZATION, IT_LOCALIZATION),
  ru: withFallback(ENG_LOCALIZATION, RU_LOCALIZATION),
  el: withFallback(ENG_LOCALIZATION, EL_LOCALIZATION),
};
