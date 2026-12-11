import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import AuthenticationIcon from "@/assets/authentication.svg?react";
import NotificationIcon from "@/assets/notification.svg?react";
import PageIcon from "@/assets/pages.svg?react";
import PaypalIcon from "@/assets/paypal.svg?react";
import PhoneIcon from "@/assets/phone.svg?react";
import "./TimelinePage.css";

const events = [
  {
    title: "$8900, Design changes",
    time: "2022-12-12T21:00:00Z",
    tags: ["Design"],
    icon: <NotificationIcon />,
    tone: "purple",
  },
  {
    title: "New order #1832412",
    time: "2022-12-21T23:00:00Z",
    tags: ["ORDER", "#1832"],
    icon: <PhoneIcon className="timeline-phone-icon" />,
    tone: "cyan",
  },
  {
    title: "Server payments for April",
    time: "2022-12-21T21:34:00Z",
    tags: ["Server", "Payment"],
    icon: <PaypalIcon className="timeline-paypal-icon" />,
    tone: "blue",
  },
  {
    title: "New card added for order #4395133",
    time: "2022-12-20T02:20:00Z",
    tags: ["CARD", "#439"],
    icon: <PageIcon />,
    tone: "lilac",
  },
  {
    title: "Unlock packages for development",
    time: "2022-12-18T04:54:00Z",
    tags: ["Develop"],
    icon: <AuthenticationIcon />,
    tone: "red",
  },
  {
    title: "New message unread",
    time: "2022-12-16",
    tags: ["Message"],
    icon: <AuthenticationIcon />,
    tone: "soft",
  },
];

function Timeline({ theme }: { theme: "light" | "dark" }) {
  const { t } = useTranslation("pages");
  const locale = useLocale();
  const day = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
  const dateTime = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  });
  return (
    <section className="page-panel timeline-card" data-variant={theme}>
      <h3>{t("timelineWithDottedLine")}</h3>
      <ol>
        {events.map(({ title, time, tags, icon, tone }) => (
          <li key={title} data-tone={tone}>
            <span className="timeline-icon" aria-hidden="true">
              {icon}
            </span>
            <div>
              <h6>{t("timeline." + title)}</h6>
              <small>
                <time dateTime={time}>
                  {(time.includes("T") ? dateTime : day).format(new Date(time))}
                </time>
              </small>
              <p>{t("peopleCareAboutHowYouSeeThe")}</p>
              <div className="timeline-tags">
                {tags.map((tag) => (
                  <span key={tag}>
                    {t("timeline." + tag, { defaultValue: tag })}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function TimelinePage() {
  return (
    <div className="page-stack timeline-columns">
      {/* Hai phiên bản sáng và tối của cùng timeline. */}
      <Timeline theme="light" />
      <Timeline theme="dark" />
    </div>
  );
}
