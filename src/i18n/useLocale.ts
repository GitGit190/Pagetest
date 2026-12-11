import { useTranslation } from "react-i18next";
import { getLanguage } from "./locales";

export function useLocale() {
  const { i18n } = useTranslation();
  return getLanguage(i18n.language).locale;
}
