const link = (label: string, path: string, title = label, pattern = path) => ({
  label,
  path,
  title,
  pattern,
});

export const homeLinks = [
  link("Dashboard", "/dashboard"),
  link("Analytics", "/analytics"),
];
export const pageGroups = [
  {
    label: "Profile",
    links: [
      link("Profile overview", "/profile", "Profile/Profile overview"),
      link("Teams", "/team", "Profile/Teams"),
      link("All Projects", "/projects", "Profile/All projects"),
    ],
  },
  {
    label: "Users",
    links: [
      link("Reports", "/reports", "Users/Reports"),
      link("New User", "/users/new", "Users/New User"),
    ],
  },
  {
    label: "Account",
    links: [
      link("Setting", "/settings", "Account/Setting"),
      link("Billing", "/billing", "Account/Billing"),
      link(
        "Invoice",
        "/billing/invoices/demo",
        "Account/Invoice",
        "/billing/invoices/:invoiceId",
      ),
      link("Security", "/settings/security", "Account/Security"),
    ],
  },
  {
    label: "Projects",
    links: [
      link("Timeline", "/timeline", "Project/Timeline"),
      link("New Project", "/projects/new", "Project/New project"),
    ],
  },
];
export const pageLinks = [
  link("Pricing page", "/pricing"),
  link("Charts", "/charts", "Chart"),
  link("Notification", "/notifications"),
  link("Chat", "/chat"),
];
export const applicationLinks = [
  link("Kanban", "/apps/kanban"),
  link("Wizard", "/apps/wizard/about", "Wizard", "/apps/wizard/:step"),
  link("Data tables", "/apps/data-tables"),
  link("Calendar", "/apps/calendar"),
];

export const commerceGroups = [
  {
    label: "Products",
    links: [
      link(
        "New Product",
        "/commerce/products/new/info",
        "New Product",
        "/commerce/products/new/:step",
      ),
      link(
        "Edit Product",
        "/commerce/products/1/edit",
        "Edit Product",
        "/commerce/products/:productId/edit",
      ),
      link("Product List", "/commerce/products"),
    ],
  },
  {
    label: "Orders",
    links: [
      link("Order list", "/commerce/orders", "Order List"),
      link(
        "Order Detail",
        "/commerce/orders/demo",
        "Order List",
        "/commerce/orders/:orderId",
      ),
    ],
  },
];
export const commerceLinks = commerceGroups.flatMap(({ links }) => links);

export const authLinks = [
  link("Sign Up", "/auth/signup"),
  link("Sign In", "/auth/sign-in"),
  link("Forgot Password", "/auth/forgot-password"),
];

export const navigationLinks = [
  ...homeLinks,
  ...pageGroups.flatMap(({ links }) => links),
  ...pageLinks,
  ...applicationLinks,
  ...commerceLinks,
  ...authLinks,
];
