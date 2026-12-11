import { formatDate } from "@/i18n/formatters";
import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { FolderKanban } from "lucide-react";
import { Link } from "react-router-dom";
import MoreIcon from "@/assets/more.svg?react";
import { Avatar } from "@/component/Avatar";
import { useAppSelector } from "@/store";
import "./AllProjectsPage.css";

const people = ["Max Novak", "Alice Turner", "Cameron Wu", "Leslie Alexander"];

export default function AllProjectsPage() {
  const { t } = useTranslation("pages");
  const locale = useLocale();
  const projects = useAppSelector((state) => state.projects);

  return (
    <div className="page-stack">
      {/* Danh sách dự án của hồ sơ. */}
      <section className="page-panel all-projects-panel">
        <div className="page-heading-row">
          <div className="all-projects-owner">
            <Avatar name="Max Novak" />
            <span>
              <strong>Max Novak</strong>
              <p>{t("publicRelations")}</p>
            </span>
          </div>
          <nav className="page-actions" aria-label={t("profilePages")}>
            <Link className="page-button" to="/projects" aria-current="page">
              {t("app")}
            </Link>
            <Link className="page-button" data-variant="outline" to="/chat">
              {t("messages")}
            </Link>
            <Link className="page-button" data-variant="outline" to="/settings">
              {t("settings")}
            </Link>
          </nav>
        </div>
        <h2 className="rounded-sm bg-brand-soft px-5 py-6 font-bold text-large">
          {t("someOfOurAwesomeProjects")}
        </h2>
        <div className="all-projects-projects">
          {projects.map((project) => (
            <article
              className="all-projects-project"
              data-color={project.color}
              key={project.id}
            >
              <div className="all-projects-project-heading">
                <div className="flex gap-2">
                  <span className="all-projects-icon">
                    <FolderKanban size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-primary">{project.name}</p>
                    {project.members > 0 && (
                      <div
                        className="all-projects-avatars"
                        aria-label={t("projectMembers")}
                      >
                        {people.map((name) => (
                          <Avatar key={name} name={name} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <MoreIcon />
              </div>
              <p>{project.description}</p>
              <dl>
                <div>
                  <dt>{t("participants")}</dt>
                  <dd>{project.members.toLocaleString(locale)}</dd>
                </div>
                <div>
                  <dt>{t("dueDate")}</dt>
                  <dd>
                    {formatDate(
                      project.date.split(".").reverse().join("-"),
                      locale,
                    )}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
          <Link to="/projects/new" className="all-projects-new-project">
            <h4>{t("newProject")}</h4>
          </Link>
        </div>
      </section>
    </div>
  );
}
