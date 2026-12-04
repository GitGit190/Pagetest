import AuthenticationIcon from "../../../../assets/authentication.svg?react";
import NotificationIcon from "../../../../assets/notification.svg?react";
import PageIcon from "../../../../assets/pages.svg?react";
import PaypalIcon from "../../../../assets/paypal.svg?react";
import PhoneIcon from "../../../../assets/phone.svg?react";
import "./TimelinePage.css";

const events = [
  {
    title: "$8900, Design changes",
    time: "12 Dec 9:00 PM",
    tags: ["Design"],
    icon: <NotificationIcon />,
    tone: "purple",
  },
  {
    title: "New order #1832412",
    time: "21 DEC 11 PM",
    tags: ["ORDER", "#1832"],
    icon: <PhoneIcon className="timeline-phone-icon" />,
    tone: "cyan",
  },
  {
    title: "Server payments for April",
    time: "21 DEC 9:34 PM",
    tags: ["Server", "Payment"],
    icon: <PaypalIcon className="timeline-paypal-icon" />,
    tone: "blue",
  },
  {
    title: "New card added for order #4395133",
    time: "20 DEC 2:20 AM",
    tags: ["CARD", "#439"],
    icon: <PageIcon />,
    tone: "lilac",
  },
  {
    title: "Unlock packages for development",
    time: "18 DEC 4:54 AM",
    tags: ["Develop"],
    icon: <AuthenticationIcon />,
    tone: "red",
  },
  {
    title: "New message unread",
    time: "16 DEC",
    tags: ["Message"],
    icon: <AuthenticationIcon />,
    tone: "soft",
  },
];

function Timeline({ theme }: { theme: "light" | "dark" }) {
  return (
    <section className="page-panel timeline-card" data-theme={theme}>
      <h3>Timeline with dotted line</h3>
      <ol>
        {events.map(({ title, time, tags, icon, tone }) => (
          <li key={title} data-tone={tone}>
            <span className="timeline-icon" aria-hidden="true">
              {icon}
            </span>
            <div>
              <h6>{title}</h6>
              <small>{time}</small>
              <p>
                People care about how you see the world, how you think, what
                motivates you, what you’re struggling with or afraid of.
              </p>
              <div className="timeline-tags">
                {tags.map((tag) => (
                  <span key={tag}>{tag}</span>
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
