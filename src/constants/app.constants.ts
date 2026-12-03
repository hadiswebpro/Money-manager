export const APP_NAME = "Money Manager";
export const APP_DESCRIPTION = "A personal finance dashboard";
export const APP_VERSION = "1.0.0";

export const APP_DEFAULTS = {
  locale: "en-US",
  direction: "ltr",
  currency: "TOMAN",
  currencyLabel: "Toman",
  currencySymbol: "T",
  dateFormat: "dd MMM yyyy",
  weekStartsOn: 1,
} as const;

export const PAGINATION = {
  defaultPage: 1,
  defaultPageSize: 10,
  pageSizeOptions: [10, 20, 50] as const,
} as const;
