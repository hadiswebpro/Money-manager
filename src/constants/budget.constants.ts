export const BUDGET_PERIODS = {
  weekly: "weekly",
  monthly: "monthly",
  yearly: "yearly",
  custom: "custom",
} as const;

export type BudgetPeriod = (typeof BUDGET_PERIODS)[keyof typeof BUDGET_PERIODS];

export const BUDGET_PERIOD_OPTIONS = [
  { value: BUDGET_PERIODS.weekly, label: "Weekly" },
  { value: BUDGET_PERIODS.monthly, label: "Monthly" },
  { value: BUDGET_PERIODS.yearly, label: "Yearly" },
  { value: BUDGET_PERIODS.custom, label: "Custom" },
] as const;

export const BUDGET_THRESHOLDS = {
  warning: 0.75,
  critical: 0.9,
  exceeded: 1,
} as const;

export const BUDGET_DEFAULTS = {
  spent: 0,
  period: BUDGET_PERIODS.monthly,
} as const;
