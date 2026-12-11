import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/component/LanguageSwitcher";
import { ThemeSwitcher } from "@/component/ThemeSwitcher";
import type { ReactNode } from "react";
import portrait from "../assets/woman 1.png";
import "./AuthLayout.css";

export function AuthLayout({
  children,
  reset = false,
  mode = "login",
}: {
  children: ReactNode;
  reset?: boolean;
  mode?: "login" | "signup" | "reset";
}) {
  const { t } = useTranslation("auth");
  useEffect(() => {
    document.title = t(mode + ".title");
  }, [t, mode]);
  return (
    <main className="auth-layout">
      <div className="auth-card" data-reset={reset}>
        <div className="auth-content">
          <div className="appearance-controls">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
          {children}
        </div>
        {!reset && (
          <aside className="auth-aside">
            <p>{t("aside")}</p>
            <img src={portrait} alt="" width={619} height={616} />
          </aside>
        )}
      </div>
    </main>
  );
}
