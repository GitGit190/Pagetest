import { useTranslation } from "react-i18next";
import { Select } from "@/component/Select";
import { useState } from "react";
import MailIcon from "@/assets/mail.svg?react";
import PlusIcon from "@/assets/plus.svg?react";
import { Avatar } from "@/component/Avatar";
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
  const { t } = useTranslation("pages");
  const [members, setMembers] = useState(initialMembers);
  const [inviteRows, setInviteRows] = useState(3);
  const [inviteRoles, setInviteRoles] = useState<Record<number, string>>({});
  const [selected, setSelected] = useState<string[]>([]);
  const [inviteCount, setInviteCount] = useState<number>();

  function removeMembers(ids: string[]) {
    setMembers((current) => current.filter(({ id }) => !ids.includes(id)));
    setSelected((current) => current.filter((id) => !ids.includes(id)));
  }

  return (
    <div className="page-stack">
      <section className="page-panel team-panel">
        <header>
          <h1>{t("teamManagement")}</h1>
          <p className="page-caption">
            {t("manageYourTeamMembersAndTheirAccount")}
          </p>
        </header>

        {/* Form mời thành viên và chọn quyền. */}
        <div className="team-section">
          <div>
            <h3>{t("inviteTeamMembers")}</h3>
            <p className="page-caption">
              {t("getYourProjectsUpAndRunningFaster")}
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
              setInviteCount(additions.length);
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
                      aria-label={t("inviteEmail", { count: index + 1 })}
                      placeholder="team@example.com"
                    />
                  </label>
                  <div className="team-invite-role">
                    <Select
                      name={"role-" + index}
                      aria-label={t("inviteRole", { count: index + 1 })}
                      value={role}
                      onValueChange={(value) => {
                        setInviteRoles((current) => ({
                          ...current,
                          [index]: value,
                        }));
                      }}
                      options={roles.map((value) => ({
                        value,
                        label: t("role." + value),
                      }))}
                    />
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
                <PlusIcon aria-hidden="true" /> {t("addAnother")}
              </button>
              <button
                type="submit"
                className="flex gap-2 text-brand items-center px-4"
              >
                <MailIcon />
                {t("sendInvites")}
              </button>
            </div>
            {inviteCount !== undefined && (
              <p className="page-feedback" role="status">
                {inviteCount
                  ? t("invitesAdded", { count: inviteCount })
                  : t("newInviteEmail")}
              </p>
            )}
          </form>
        </div>

        {/* Bảng người dùng của team và quyền từng thành viên. */}
        <div className="team-section">
          <div>
            <h3>{t("teamMembersHeading")}</h3>
            <p className="page-caption">
              {t("collaborateAndManageMemberAccess")}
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
                {t("removeSelected")}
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
                      {t("name")}
                    </label>
                  </th>
                  <th aria-label={t("roleAndActions")} />
                </tr>
              </thead>
              <tbody>
                {members.map(({ id, name, email, role }) => (
                  <tr key={id}>
                    <td>
                      <label className="team-member">
                        <input
                          type="checkbox"
                          aria-label={t("selection", { name })}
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
                        <p>{t("role." + role)}</p>
                        <p>{t("delete")}</p>
                        <p className="text-brand">{t("edit")}</p>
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
