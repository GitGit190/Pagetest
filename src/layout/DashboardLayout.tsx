import { useEffect } from "react";
import { matchPath, Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "../component/Sidebar";
import { TopBar } from "../component/TopBar";
import { navigationLinks } from "../navigation";
import "./DashboardLayout.css";

export function DashboardLayout() {
  const { pathname } = useLocation();

  const title =
    navigationLinks.find(({ pattern }) => matchPath(pattern, pathname))
      ?.title ?? "Dashboard";

  useEffect(() => {
    document.title = title;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div
      className="dashboard-layout-shell"
      data-commerce={pathname.startsWith("/commerce/") || undefined}
    >
      <Sidebar />
      <main className="dashboard-layout-content">
        <TopBar title={title} />
        <Outlet />
      </main>
    </div>
  );
}
