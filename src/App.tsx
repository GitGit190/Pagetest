import { useTranslation } from "react-i18next";
import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "./layout/DashboardLayout";
import { AnalyticsPage } from "./pages/home/AnalyticsPage";
import { DashboardPage } from "./pages/home/DashboardPage";

const pages = [
  {
    path: "/projects",
    Component: lazy(
      () => import("./pages/pages/profile/all-projects/AllProjectsPage"),
    ),
  },
  {
    path: "/users/new",
    Component: lazy(() => import("./pages/pages/users/new-user/NewUserPage")),
  },
  {
    path: "/billing/invoices/:invoiceId",
    Component: lazy(() => import("./pages/pages/account/invoice/InvoicePage")),
  },
  {
    path: "/settings/security",
    Component: lazy(
      () => import("./pages/pages/account/security/SecurityPage"),
    ),
  },
  {
    path: "/team",
    Component: lazy(() => import("./pages/pages/profile/team/TeamPage")),
  },
  {
    path: "/billing",
    Component: lazy(() => import("./pages/pages/account/billing/BillingPage")),
  },
  {
    path: "/projects/new",
    Component: lazy(
      () => import("./pages/pages/projects/new-project/NewProjectPage"),
    ),
  },
  {
    path: "/profile",
    Component: lazy(() => import("./pages/pages/profile/overview/ProfilePage")),
  },
  {
    path: "/reports",
    Component: lazy(() => import("./pages/pages/users/report/ReportPage")),
  },
  {
    path: "/settings",
    Component: lazy(() => import("./pages/pages/account/setting/SettingPage")),
  },
  {
    path: "/timeline",
    Component: lazy(
      () => import("./pages/pages/projects/timeline/TimelinePage"),
    ),
  },
  {
    path: "/pricing",
    Component: lazy(() => import("./pages/pages/pricing/PricingPage")),
  },
  {
    path: "/charts",
    Component: lazy(() => import("./pages/pages/charts/ChartsPage")),
  },
  {
    path: "/notifications",
    Component: lazy(
      () => import("./pages/pages/notification/NotificationPage"),
    ),
  },
  {
    path: "/chat",
    Component: lazy(() => import("./pages/pages/chat/ChatPage")),
  },
  {
    path: "/apps/kanban",
    Component: lazy(() => import("./pages/applications/kanban/KanbanPage")),
  },
  {
    path: "/apps/wizard/:step",
    Component: lazy(() => import("./pages/applications/wizard/WizardPage")),
  },
  {
    path: "/apps/data-tables",
    Component: lazy(
      () => import("./pages/applications/data-tables/DataTablesPage"),
    ),
  },
  {
    path: "/apps/calendar",
    Component: lazy(() => import("./pages/applications/calendar/CalendarPage")),
  },
  {
    path: "/commerce/products/new/:step",
    Component: lazy(
      () => import("./pages/e-commerce/products/add-product/AddProductPage"),
    ),
  },
  {
    path: "/commerce/products/:productId/edit",
    Component: lazy(
      () => import("./pages/e-commerce/products/edit-product/EditProductPage"),
    ),
  },
  {
    path: "/commerce/products",
    Component: lazy(
      () => import("./pages/e-commerce/products/product-list/ProductListPage"),
    ),
  },
  {
    path: "/commerce/orders",
    Component: lazy(
      () => import("./pages/e-commerce/orders/order-list/OrderListPage"),
    ),
  },
  {
    path: "/commerce/orders/:orderId",
    Component: lazy(
      () => import("./pages/e-commerce/orders/order-detail/OrderDetailPage"),
    ),
  },
];

const authPages = [
  {
    path: "/auth/signup/:variant?",
    Component: lazy(() => import("./pages/authentication/signup/SignupPage")),
  },
  {
    path: "/auth/sign-in",
    Component: lazy(() => import("./pages/authentication/sign-in/SignInPage")),
  },
  {
    path: "/auth/forgot-password",
    Component: lazy(
      () => import("./pages/authentication/forgot-password/ForgotPasswordPage"),
    ),
  },
];

export default function App() {
  const { t } = useTranslation("common");
  return (
    <Suspense
      fallback={
        <p className="route-loading" role="status">
          {t("loadingPage")}
        </p>
      }
    >
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          {pages.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
        </Route>
        {authPages.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
        <Route
          path="/auth/login"
          element={<Navigate to="/auth/sign-in" replace />}
        />
      </Routes>
    </Suspense>
  );
}
