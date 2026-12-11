import { useState } from "react";
import { useTranslation } from "react-i18next";
import { getLanguage, languages } from "@/i18n/locales";
import { Select } from "./Select";

const options = languages.map(({ code, name }) => ({
  value: code,
  label: name,
  lang: code,
}));

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const [pending, setPending] = useState(false);

  return (
    <div className="language-switcher">
      <Select
        aria-label={t("language")}
        value={getLanguage(i18n.language).code}
        disabled={pending}
        options={options}
        onValueChange={async (value) => {
          const { code } = getLanguage(value);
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
      />
    </div>
  );
}
