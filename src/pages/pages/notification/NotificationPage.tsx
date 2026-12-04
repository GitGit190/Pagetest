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
  const [visible, setVisible] = useState<Tone[]>([...tones]);
  const [notification, setNotification] = useState<Tone>();

  return (
    <div className="page-stack notification-wrapper">
      {/* Các alert có thể đóng theo từng loại. */}
      <section className="page-panel notification-alerts">
        <h2>Alert</h2>
        {visible.map((tone) => (
          <div className="notification-alert" data-tone={tone} key={tone}>
            <p>
              A simple {tone} alert with <strong>an example link</strong>. Give
              it a click if you like.
            </p>
            <button
              type="button"
              aria-label={"Dismiss " + tone + " alert"}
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
            Restore alerts
          </button>
        )}
      </section>

      {/* Nút hiển thị các loại toast. */}
      <section className="page-panel notification-preview">
        <h2 className="section-heading">Notification</h2>
        <p className="page-caption">
          Notifications on this page use Toasts from Bootstrap. Read more details here.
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
              {type} Notification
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
          <span>{notification} Notification</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotification(undefined)}
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
