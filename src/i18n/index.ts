import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpBackend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";
import { defaultLanguage, getLanguage, languages } from "./locales";

i18n.on("languageChanged", (language) => {
  const code = getLanguage(language).code;
  document.documentElement.lang = code;
  document.documentElement.dir = i18n.dir(code);
});

void i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: languages.map(({ code }) => code),
    fallbackLng: defaultLanguage,
    load: "languageOnly",
    ns: ["common"],
    defaultNS: "common",
    keySeparator: false,
    backend: {
      loadPath: `${import.meta.env.BASE_URL}locales/{{lng}}/{{ns}}.json`,
    },
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: "week3.language",
      caches: [],
    },
    interpolation: { escapeValue: false },
  });
