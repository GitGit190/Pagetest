import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "../component/navigation/Sidebar";
import { TopBar } from "../component/navigation/TopBar";
import "./DashboardLayout.css";

export function DashboardLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div
      className="dashboard-layout-shell"
      data-commerce={pathname.startsWith("/commerce/") || undefined}
    >
      <Sidebar />
      <main className="dashboard-layout-content">
        <TopBar />
        <Outlet />
      </main>
    </div>
  );
}
