import ApplicationIcon from "@/assets/application.svg?react";
import AuthenticationIcon from "@/assets/authentication.svg?react";
import EcommerceIcon from "@/assets/ecommerce.svg?react";
import HomeIcon from "@/assets/home.svg?react";
import PagesIcon from "@/assets/pages.svg?react";

export type NavigationNode =
  | {
      type: "link";
      hidden?: boolean;
      label: string;
      path: string;
      pattern?: string;
      title?: string;
      icon?: typeof HomeIcon;
    }
  | {
      type: "group";
      hidden?: boolean;
      label: string;
      children: NavigationNode[];
      icon?: typeof HomeIcon;
      spacing?: "compact";
    };

export const navigation: { items: NavigationNode[] } = {
  items: [
    {
      type: "group",
      label: "nav.home",
      icon: HomeIcon,
      children: [
        { type: "link", label: "nav.dashboard", path: "/dashboard" },
        { type: "link", label: "nav.analytics", path: "/analytics" },
      ],
    },
    {
      type: "group",
      label: "nav.pages",
      icon: PagesIcon,
      children: [
        {
          type: "group",
          label: "nav.profile",
          children: [
            {
              type: "link",
              label: "nav.profileOverview",
              path: "/profile",
              title: "nav.profileProfileOverview",
            },
            {
              type: "link",
              label: "nav.teams",
              path: "/team",
              title: "nav.profileTeams",
            },
            {
              type: "link",
              label: "nav.allProjects",
              path: "/projects",
              title: "nav.profileAllProjects",
            },
          ],
        },
        {
          type: "group",
          label: "nav.users",
          children: [
            {
              type: "link",
              label: "nav.reports",
              path: "/reports",
              title: "nav.usersReports",
            },
            {
              type: "link",
              label: "nav.newUser",
              path: "/users/new",
              title: "nav.usersNewUser",
            },
          ],
        },
        {
          type: "group",
          label: "nav.account",
          children: [
            {
              type: "link",
              label: "nav.setting",
              path: "/settings",
              title: "nav.accountSetting",
            },
            {
              type: "link",
              label: "nav.billing",
              path: "/billing",
              title: "nav.accountBilling",
            },
            {
              type: "link",
              label: "nav.invoice",
              path: "/billing/invoices/demo",
              title: "nav.accountInvoice",
              pattern: "/billing/invoices/:invoiceId",
            },
            {
              type: "link",
              label: "nav.security",
              path: "/settings/security",
              title: "nav.accountSecurity",
            },
          ],
        },
        {
          type: "group",
          label: "nav.projects",
          children: [
            {
              type: "link",
              label: "nav.timeline",
              path: "/timeline",
              title: "nav.projectTimeline",
            },
            {
              type: "link",
              label: "nav.newProject",
              path: "/projects/new",
              title: "nav.projectNewProject",
            },
          ],
        },
        { type: "link", label: "nav.pricingPage", path: "/pricing" },
        {
          type: "link",
          label: "nav.charts",
          path: "/charts",
          title: "nav.chart",
        },
        { type: "link", label: "nav.notification", path: "/notifications" },
        { type: "link", label: "nav.chat", path: "/chat" },
      ],
    },
    {
      type: "group",
      label: "nav.applications",
      icon: ApplicationIcon,
      children: [
        { type: "link", label: "nav.kanban", path: "/apps/kanban" },
        {
          type: "link",
          label: "nav.wizard",
          path: "/apps/wizard/about",
          pattern: "/apps/wizard/:step",
        },
        { type: "link", label: "nav.dataTables", path: "/apps/data-tables" },
        { type: "link", label: "nav.calendar", path: "/apps/calendar" },
      ],
    },
    {
      type: "group",
      label: "nav.eCommerce",
      icon: EcommerceIcon,
      spacing: "compact",
      children: [
        { type: "link", label: "nav.overview", path: "" },
        {
          type: "group",
          label: "nav.products",
          children: [
            {
              type: "link",
              label: "nav.newProduct",
              path: "/commerce/products/new/info",
              pattern: "/commerce/products/new/:step",
            },
            {
              type: "link",
              label: "nav.editProduct",
              path: "/commerce/products/1/edit",
              pattern: "/commerce/products/:productId/edit",
            },
            {
              type: "link",
              label: "nav.productList",
              path: "/commerce/products",
            },
          ],
        },
        {
          type: "group",
          label: "nav.orders",
          children: [
            {
              type: "link",
              label: "nav.orderList",
              path: "/commerce/orders",
              title: "nav.orderListTitle",
            },
            {
              type: "link",
              label: "nav.orderDetail",
              path: "/commerce/orders/demo",
              title: "nav.orderListTitle",
              pattern: "/commerce/orders/:orderId",
            },
          ],
        },
      ],
    },
    {
      type: "link",
      label: "nav.authentication",
      icon: AuthenticationIcon,
      path: "/auth/signup",
    },
  ],
};
