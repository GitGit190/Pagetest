import { Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import { setTheme, useTheme } from "@/theme/theme";

export function ThemeSwitcher() {
  const { t } = useTranslation();
  const dark = useTheme() === "dark";

  return (
    <button
      type="button"
      className="theme-switcher"
      aria-label={t("theme.darkMode")}
      aria-pressed={dark}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {dark ? (
        <Moon size={16} aria-hidden="true" />
      ) : (
        <Sun size={16} aria-hidden="true" />
      )}
    </button>
  );
}
