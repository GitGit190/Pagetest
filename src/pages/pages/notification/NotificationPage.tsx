import { Trans, useTranslation } from "react-i18next";
import { X } from "lucide-react";
import { useState } from "react";
import "./NotificationPage.css";

const tones = [
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "info",
  "light",
  "dark",
] as const;
type Tone = (typeof tones)[number];
const notificationTypes: Tone[] = ["success", "warning", "danger", "secondary"];

export default function NotificationPage() {
  const { t } = useTranslation("pages");
  const [visible, setVisible] = useState<Tone[]>([...tones]);
  const [notification, setNotification] = useState<Tone>();

  return (
    <div className="page-stack notification-wrapper">
      {/* Các alert có thể đóng theo từng loại. */}
      <section className="page-panel notification-alerts">
        <h2>{t("alert")}</h2>
        {visible.map((tone) => (
          <div className="notification-alert" data-tone={tone} key={tone}>
            <p>
              <Trans
                ns="pages"
                i18nKey="alertExample"
                values={{ tone: t("tone." + tone) }}
                components={{ emphasis: <strong /> }}
              />
            </p>
            <button
              type="button"
              aria-label={t("dismissAlert", { tone: t("tone." + tone) })}
              onClick={() =>
                setVisible((items) => items.filter((item) => item !== tone))
              }
            >
              <X size={17} />
            </button>
          </div>
        ))}
        {visible.length === 0 && (
          <button
            type="button"
            className="page-button"
            data-variant="outline"
            onClick={() => setVisible([...tones])}
          >
            {t("restoreAlerts")}
          </button>
        )}
      </section>

      {/* Nút hiển thị các loại toast. */}
      <section className="page-panel notification-preview">
        <h2 className="section-heading">{t("notification")}</h2>
        <p className="page-caption">
          {t("notificationsOnThisPageUseToastsFrom")}
        </p>
        <div className="notification-buttons">
          {notificationTypes.map((type) => (
            <button
              className="notification-trigger"
              data-tone={type}
              key={type}
              type="button"
              onClick={() => setNotification(type)}
            >
              {t("notificationTone", { tone: t("tone." + type) })}
            </button>
          ))}
        </div>
      </section>
      {notification && (
        <div
          className="notification-toast"
          data-tone={notification}
          role="status"
        >
          <span>
            {t("notificationTone", { tone: t("tone." + notification) })}
          </span>
          <button
            type="button"
            aria-label={t("dismissNotification")}
            onClick={() => setNotification(undefined)}
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
