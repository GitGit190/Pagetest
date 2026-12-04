import { Play, Send } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Avatar } from "../../../component/Avatar";
import { useUser } from "../../../context/UserContext";
import "./ChatPage.css";

const contacts = [
  { name: "Jacob Jones", job: "Marketing Coordinator", activity: "5m" },
  { name: "Leslie Alexander", job: "Web Designer", activity: "2h" },
  { name: "Eleanor Pena", job: "Dog Trainer", activity: "3h" },
  { name: "Kathryn Murphy", job: "Medical Assistant", activity: "5h" },
  { name: "Wade Warren", job: "Web Designer", activity: "5h" },
  { name: "Marvin McKinney", job: "Nursing Assistant", activity: "7h" },
  { name: "Esther Howard", job: "Design Lead", activity: "1d" },
  { name: "Courtney Henry", job: "Product Designer", activity: "1d" },
  { name: "Kristin Watson", job: "Coordinator", activity: "1d" },
  { name: "Cameron Williamson", job: "Account Manager", activity: "2d" },
];

type Message = {
  id: string;
  body: string;
  time: string;
  sent?: boolean;
  voice?: boolean;
};
const initialMessages: Message[] = [
  {
    id: "1",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dolor mollis leo proin turpis eu hac. Tortor dolor eu at bibendum suspendisse. Feugiat mi eu, rhoncus diam consectetur libero morbi pharetra.",
    time: "10:15 pm",
  },
  {
    id: "2",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dolor mollis leo proin turpis eu hac. Tortor dolor eu at bibendum suspendisse.",
    time: "10:15 pm",
    sent: true,
  },
  { id: "3", body: "0:56", time: "06:00 pm", voice: true },
  { id: "4", body: "0:56", time: "06:00 pm", voice: true },
  {
    id: "5",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dolor mollis leo proin turpis eu hac. Tortor dolor eu at bibendum suspendisse.",
    time: "10:15 pm",
    sent: true,
  },
  {
    id: "6",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dolor mollis leo proin turpis eu hac. Tortor dolor eu at bibendum suspendisse. Feugiat mi eu, rhoncus diam consectetur libero morbi pharetra.",
    time: "10:15 pm",
  },
];
const voiceWaveform = [
  5, 9, 16, 6, 11, 5, 14, 8, 18, 6, 10, 16, 7, 12, 5, 14, 8, 17, 6, 12, 7, 16,
  9, 5,
];

export default function ChatPage() {
  const { user } = useUser();
  const [active, setActive] = useState(contacts[1].name);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [threads, setThreads] = useState<Record<string, Message[]>>({
    [contacts[1].name]: initialMessages,
  });
  const [voiceNotice, setVoiceNotice] = useState(false);

  const visibleContacts = contacts.filter(({ name, job }) =>
    (name + " " + job).toLowerCase().includes(query.trim().toLowerCase()),
  );
  const messages = threads[active] ?? [];
  const senderName = user ? `${user.firstName} ${user.lastName}` : "Mark David";

  function sendMessage() {
    const body = draft.trim();
    if (!body) return;

    const time = new Intl.DateTimeFormat("en", {
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date());
    setThreads((current) => ({
      ...current,
      [active]: [
        ...(current[active] ?? []),
        { id: crypto.randomUUID(), body, time, sent: true },
      ],
    }));
    setDraft("");
  }

  return (
    <div className="page-stack chat-page">
      <header className="page-heading-row">
        <div className="chat-identity">
          <Avatar name="Mark David" />
          <span>
            <strong>Mark David</strong>
            <small>mark@example.com</small>
          </span>
        </div>
        <nav
          className="page-actions chat-profile-actions"
          aria-label="Profile actions"
        >
          <Link className="page-button" to="/profile">
            App
          </Link>
          <Link
            className="page-button"
            data-variant="outline"
            to="/chat"
            aria-current="page"
          >
            Message
          </Link>
          <Link className="page-button" data-variant="outline" to="/settings">
            Setting
          </Link>
        </nav>
      </header>
      <div className="chat-columns">
        {/* Thanh tìm kiếm và danh sách hội thoại. */}
        <aside className="chat-contacts">
          <input
            className="page-input"
            type="search"
            aria-label="Search conversations"
            placeholder="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <ul>
            {visibleContacts.map(({ name, job, activity }) => (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={active === name}
                  onClick={() => {
                    setActive(name);
                    setDraft("");
                    setVoiceNotice(false);
                  }}
                >
                  <Avatar name={name} />
                  <span>
                    <strong>{name}</strong>
                    <small>{job}</small>
                  </span>
                  <small>{activity}</small>
                  <small className="chat-contact-preview">
                    Lorem ipsum dolor sit amet
                  </small>
                </button>
              </li>
            ))}
          </ul>
          {!visibleContacts.length && (
            <p className="page-caption">No conversations found.</p>
          )}
        </aside>

        {/* Luồng tin nhắn và ô soạn của hội thoại đang chọn. */}
        <section
          className="page-panel chat-thread"
          aria-label={"Chat with " + active}
        >
          <header className="chat-date">August 21</header>
          <div
            className="chat-messages"
            role="log"
            aria-label={"Messages with " + active}
          >
            {messages.map(({ id, body, time, sent, voice }) => (
              <div key={id} className="chat-message" data-sent={sent ?? false}>
                <Avatar
                  name={sent ? senderName : active}
                  image={sent ? user?.image : undefined}
                />
                <div>
                  {voice ? (
                    <button
                      type="button"
                      className="chat-voice"
                      aria-label={"Voice message, " + body}
                      onClick={() => setVoiceNotice(true)}
                    >
                      <Play size={15} aria-hidden="true" />
                      <span className="chat-waveform" aria-hidden="true">
                        {voiceWaveform.map((height, index) => (
                          <i key={index} style={{ height }} />
                        ))}
                      </span>
                      <small>{body}</small>
                    </button>
                  ) : (
                    <p>{body}</p>
                  )}
                  <small>{time}</small>
                </div>
              </div>
            ))}
            {!messages.length && (
              <p className="page-caption">
                Start a conversation with {active}.
              </p>
            )}
          </div>
          {voiceNotice && (
            <p className="page-caption" role="status">
              Audio is unavailable for this demo message.
            </p>
          )}
          <form
            className="chat-composer"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              className="page-input"
              aria-label="Write a message"
              placeholder="Write a message..."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
            <button
              className="page-button"
              type="submit"
              aria-label="Send message"
              disabled={!draft.trim()}
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
