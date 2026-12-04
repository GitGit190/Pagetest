import { ChevronDown } from "lucide-react";
import { useState } from "react";
import MailIcon from "../../../../assets/mail.svg?react";
import PlusIcon from "../../../../assets/plus.svg?react";
import { Avatar } from "../../../../component/Avatar";
import "./TeamPage.css";

const roles = ["Read-only", "Editor", "Admin"];
const initialMembers = [
  "Olivia Rhye",
  "Phoenix Baker",
  "Lana Steiner",
  "Demi Wilkinson",
  "Candice Wu",
].map((name, index) => ({
  id: String(index),
  name,
  email: name.toLowerCase().replace(" ", ".") + "@example.com",
  role: "Admin",
}));

export default function TeamPage() {
  const [members, setMembers] = useState(initialMembers);
  const [inviteRows, setInviteRows] = useState(3);
  const [inviteRoles, setInviteRoles] = useState<Record<number, string>>({});
  const [selected, setSelected] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");

  function removeMembers(ids: string[]) {
    setMembers((current) => current.filter(({ id }) => !ids.includes(id)));
    setSelected((current) => current.filter((id) => !ids.includes(id)));
  }

  return (
    <div className="page-stack">
      <section className="page-panel team-panel">
        <header>
          <h1>Team management</h1>
          <p className="page-caption">
            Manage your team members and their account permissions here.
          </p>
        </header>

        {/* Form mời thành viên và chọn quyền. */}
        <div className="team-section">
          <div>
            <h3>Invite team members</h3>
            <p className="page-caption">
              Get your projects up and running faster by inviting your team to
              collaborate.
            </p>
          </div>
          <form
            className="page-form"
            onReset={() => setInviteRoles({})}
            onSubmit={(event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const entries = new FormData(form);
              const seen = new Set(members.map(({ email }) => email));
              const additions: typeof initialMembers = [];
              for (let index = 0; index < inviteRows; index += 1) {
                const email = String(entries.get("email-" + index) ?? "")
                  .trim()
                  .toLowerCase();
                if (!email || seen.has(email)) continue;
                seen.add(email);
                additions.push({
                  id: crypto.randomUUID(),
                  name: email.split("@")[0] || email,
                  email,
                  role: String(entries.get("role-" + index)),
                });
              }
              if (additions.length) {
                setMembers((current) => [...current, ...additions]);
                form.reset();
              }
              setFeedback(
                additions.length
                  ? additions.length + " demo invitation(s) added."
                  : "Enter a new email address.",
              );
            }}
          >
            {Array.from({ length: inviteRows }, (_, index) => {
              const role = inviteRoles[index] ?? roles[0];

              return (
                <div className="team-invite-row" key={index}>
                  <label>
                    <MailIcon aria-hidden="true" />
                    <input
                      name={"email-" + index}
                      type="email"
                      aria-label={"Invite email " + (index + 1)}
                      placeholder="team@example.com"
                    />
                  </label>
                  <div className="team-invite-role">
                    <span aria-hidden="true">{role}</span>
                    <ChevronDown size={16} aria-hidden="true" />
                    <select
                      name={"role-" + index}
                      aria-label={"Invite role " + (index + 1)}
                      value={role}
                      onChange={(event) => {
                        const value = event.target.value;
                        setInviteRoles((current) => ({ ...current, [index]: value }));
                      }}
                    >
                      {roles.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            })}

            <div className="page-heading-row">
              <button
                type="button"
                className="flex gap-2 text-text-muted items-center text-small"
                onClick={() => setInviteRows(inviteRows + 1)}
              >
                <PlusIcon aria-hidden="true" /> Add another
              </button>
              <button type="submit" className="flex gap-2 text-brand items-center px-4">
                <MailIcon/>
                Send invites
              </button>
            </div>
            {feedback && (
              <p className="page-feedback" role="status">
                {feedback}
              </p>
            )}
          </form>
        </div>

        {/* Bảng người dùng của team và quyền từng thành viên. */}
        <div className="team-section">
          <div>
            <h3>Team members</h3>
            <p className="page-caption">
              Collaborate and manage member access.
            </p>
          </div>
          <div className="page-table-wrap">
            {selected.length > 0 && (
              <button
                type="button"
                className="page-button"
                data-variant="outline"
                onClick={() => removeMembers(selected)}
              >
                Remove selected
              </button>
            )}
            <table className="page-table">
              <thead>
                <tr>
                  <th>
                    <label className="text-small flex items-center gap-2 text-text-muted">
                      <input
                        type="checkbox"
                        checked={
                          members.length > 0 &&
                          selected.length === members.length
                        }
                        onChange={(event) =>
                          setSelected(
                            event.target.checked
                              ? members.map(({ id }) => id)
                              : [],
                          )
                        }
                      />{" "}
                      Name
                    </label>
                  </th>
                  <th aria-label="Role and actions" />
                </tr>
              </thead>
              <tbody>
                {members.map(({ id, name, email }) => (
                  <tr key={id}>
                    <td>
                      <label className="team-member">
                        <input
                          type="checkbox"
                          aria-label={"Select " + name}
                          checked={selected.includes(id)}
                          onChange={(event) =>
                            setSelected(
                              event.target.checked
                                ? [...selected, id]
                                : selected.filter(
                                    (memberId) => memberId !== id,
                                  ),
                            )
                          }
                        />
                        <Avatar name={name} />
                        <span>
                          <strong>{name}</strong>
                          <small>{email}</small>
                        </span>
                      </label>
                    </td>
                    <td>
                      <div className="ml-auto page-actions team-member-actions">
                        <p>Admin</p>
                        <p>Delete</p>
                        <p className="text-brand">Edit</p>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
