import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { getLanguage, languages } from "@/i18n/locales";

export function LanguageSwitcher() {
  const id = useId();
  const { t, i18n } = useTranslation();
  const [pending, setPending] = useState(false);

  return (
    <div className="language-switcher">
      <label className="sr-only" htmlFor={id}>
        {t("language")}
      </label>
      <select
        id={id}
        value={getLanguage(i18n.language).code}
        disabled={pending}
        onChange={async ({ currentTarget }) => {
          const { code } = getLanguage(currentTarget.value);
          setPending(true);
          try {
            await i18n.changeLanguage(code);
            localStorage.setItem("week3.language", code);
          } catch {
            // Changing language still works when browser storage is disabled.
          } finally {
            setPending(false);
          }
        }}
      >
        {languages.map(({ code, name }) => (
          <option key={code} lang={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}
