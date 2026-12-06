import { createContext, useContext, useEffect, useState } from "react";
import { LOCALES } from "../helpers/locales";
import { isLanguageCode, serverLanguage } from "@/lib/languages";
import { getLanguageValue, setLanguageValue } from "../helpers/language";
import { getStorage } from "@/helpers/token";
import { put } from "@/api/apiService";

const LocalizationContext = createContext(/** @type {any} */ (null));
export const useLocalization = () => {
  return useContext(LocalizationContext);
};
export const LocalizationProvider = ({ children }) => {
  const [localization, setLocalization] = useState(LOCALES.sr);

  const getLanguageFromStorage = async () => {
    await getLanguageValue().then((res) => {
      if (res) {
        const prom = { code: res };
        changeLocalization(prom);
      } else {
        setLocalization(LOCALES.sr);
      }
    });
  };
  useEffect(() => {
    getLanguageFromStorage();
  }, []);

  const changeFirebaseLocalization = async (lang) => {
    // the backend only knows sr/en (push texts, Language collection)
    const langData = serverLanguage(lang);
    try {
      const token = await getStorage();
      if (!token) return;
      await put(`/admin/users/${token}/changeLanguage`, { langData });
    } catch (error) {
      console.log("LocalizationContext error", error);
    }
  };
  const changeLocalization = (language) => {
    const { code } = language;
    changeFirebaseLocalization(code);

    setLanguageValue(code);
    if (isLanguageCode(code)) setLocalization(LOCALES[code]);
  };
  return (
    <LocalizationContext.Provider value={{ localization, changeLocalization }}>
      {children}
    </LocalizationContext.Provider>
  );
};

export default LocalizationContext;
