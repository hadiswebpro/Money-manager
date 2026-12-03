export const APP_ROUTES = {
  dashboard: "/",
  transactions: "/transactions",
  wallets: "/wallets",
  categories: "/categories",
  budgets: "/budgets",
  goals: "/goals",
  reports: "/reports",
  calendar: "/calendar",
  settings: "/settings",
} as const;

export type AppRoute = (typeof APP_ROUTES)[keyof typeof APP_ROUTES];

export const MAIN_NAVIGATION = [
  { id: "dashboard", label: "Dashboard", path: APP_ROUTES.dashboard, icon: "layout-dashboard" },
  { id: "transactions", label: "Transactions", path: APP_ROUTES.transactions, icon: "arrow-left-right" },
  { id: "wallets", label: "Wallets", path: APP_ROUTES.wallets, icon: "wallet" },
  { id: "categories", label: "Categories", path: APP_ROUTES.categories, icon: "tags" },
  { id: "budgets", label: "Budgets", path: APP_ROUTES.budgets, icon: "chart-pie" },
  { id: "goals", label: "Goals", path: APP_ROUTES.goals, icon: "target" },
  { id: "reports", label: "Reports", path: APP_ROUTES.reports, icon: "chart-no-axes-combined" },
  { id: "calendar", label: "Calendar", path: APP_ROUTES.calendar, icon: "calendar-days" },
] as const;

export const SECONDARY_NAVIGATION = [
  { id: "settings", label: "Settings", path: APP_ROUTES.settings, icon: "settings" },
] as const;
