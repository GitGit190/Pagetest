import { FolderKanban } from "lucide-react";
import { Link } from "react-router-dom";
import MoreIcon from "../../../../assets/more.svg?react";
import { Avatar } from "../../../../component/Avatar";
import { useAppSelector } from "../../../../store";
import "./AllProjectsPage.css";

const people = ["Max Novak", "Alice Turner", "Cameron Wu", "Leslie Alexander"];

export default function AllProjectsPage() {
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
              <p>Public Relations</p>
            </span>
          </div>
          <nav className="page-actions" aria-label="Profile pages">
            <Link className="page-button" to="/projects" aria-current="page">
              App
            </Link>
            <Link className="page-button" data-variant="outline" to="/chat">
              Messages
            </Link>
            <Link className="page-button" data-variant="outline" to="/settings">
              Settings
            </Link>
          </nav>
        </div>
        <h2 className="rounded-sm bg-[#e9e4f3] px-5 py-6 font-bold text-large">Some of Our Awesome projects</h2>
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
                        aria-label="Project members"
                      >
                        {people.map((name) => (
                          <Avatar key={name} name={name} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <MoreIcon/>
              </div>
              <p>{project.description}</p>
              <dl>
                <div>
                  <dt>Participants</dt>
                  <dd>{project.members}</dd>
                </div>
                <div>
                  <dt>Due date</dt>
                  <dd>{project.date}</dd>
                </div>
              </dl>
            </article>
          ))}
          <Link to="/projects/new" className="all-projects-new-project">
            <h4>New Project</h4>
          </Link>
        </div>
      </section>
    </div>
  );
}
