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
      label: "Home",
      icon: HomeIcon,
      children: [
        { type: "link", label: "Dashboard", path: "/dashboard" },
        { type: "link", label: "Analytics", path: "/analytics" },
      ],
    },
    {
      type: "group",
      label: "Pages",
      icon: PagesIcon,
      children: [
        {
          type: "group",
          label: "Profile",
          children: [
            {
              type: "link",
              label: "Profile overview",
              path: "/profile",
              title: "Profile/Profile overview",
            },
            {
              type: "link",
              label: "Teams",
              path: "/team",
              title: "Profile/Teams",
            },
            {
              type: "link",
              label: "All Projects",
              path: "/projects",
              title: "Profile/All projects",
            },
          ],
        },
        {
          type: "group",
          label: "Users",
          children: [
            {
              type: "link",
              label: "Reports",
              path: "/reports",
              title: "Users/Reports",
            },
            {
              type: "link",
              label: "New User",
              path: "/users/new",
              title: "Users/New User",
            },
          ],
        },
        {
          type: "group",
          label: "Account",
          children: [
            {
              type: "link",
              label: "Setting",
              path: "/settings",
              title: "Account/Setting",
            },
            {
              type: "link",
              label: "Billing",
              path: "/billing",
              title: "Account/Billing",
            },
            {
              type: "link",
              label: "Invoice",
              path: "/billing/invoices/demo",
              title: "Account/Invoice",
              pattern: "/billing/invoices/:invoiceId",
            },
            {
              type: "link",
              label: "Security",
              path: "/settings/security",
              title: "Account/Security",
            },
          ],
        },
        {
          type: "group",
          label: "Projects",
          children: [
            {
              type: "link",
              label: "Timeline",
              path: "/timeline",
              title: "Project/Timeline",
            },
            {
              type: "link",
              label: "New Project",
              path: "/projects/new",
              title: "Project/New project",
            },
          ],
        },
        { type: "link", label: "Pricing page", path: "/pricing" },
        { type: "link", label: "Charts", path: "/charts", title: "Chart" },
        { type: "link", label: "Notification", path: "/notifications" },
        { type: "link", label: "Chat", path: "/chat" },
      ],
    },
    {
      type: "group",
      label: "Applications",
      icon: ApplicationIcon,
      children: [
        { type: "link", label: "Kanban", path: "/apps/kanban" },
        {
          type: "link",
          label: "Wizard",
          path: "/apps/wizard/about",
          pattern: "/apps/wizard/:step",
        },
        { type: "link", label: "Data tables", path: "/apps/data-tables" },
        { type: "link", label: "Calendar", path: "/apps/calendar" },
      ],
    },
    {
      type: "group",
      label: "E-commerce",
      icon: EcommerceIcon,
      spacing: "compact",
      children: [
        { type: "link", label: "Overview", path: "" },
        {
          type: "group",
          label: "Products",
          children: [
            {
              type: "link",
              label: "New Product",
              path: "/commerce/products/new/info",
              pattern: "/commerce/products/new/:step",
            },
            {
              type: "link",
              label: "Edit Product",
              path: "/commerce/products/1/edit",
              pattern: "/commerce/products/:productId/edit",
            },
            { type: "link", label: "Product List", path: "/commerce/products" },
          ],
        },
        {
          type: "group",
          label: "Orders",
          children: [
            {
              type: "link",
              label: "Order list",
              path: "/commerce/orders",
              title: "Order List",
            },
            {
              type: "link",
              label: "Order Detail",
              path: "/commerce/orders/demo",
              title: "Order List",
              pattern: "/commerce/orders/:orderId",
            },
          ],
        },
      ],
    },
    {
      type: "link",
      label: "Authentication",
      icon: AuthenticationIcon,
      path: "/auth/signup"
    },
  ],
};
