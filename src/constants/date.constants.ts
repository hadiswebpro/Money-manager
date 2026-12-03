export const DATE_FORMATS = {
  short: "dd/MM/yyyy",
  medium: "dd MMM yyyy",
  long: "dd MMMM yyyy",
  monthYear: "MMMM yyyy",
  iso: "yyyy-MM-dd",
} as const;

export const DATE_RANGE_PRESETS = [
  { value: "today", label: "Today" },
  { value: "7-days", label: "Last 7 days" },
  { value: "30-days", label: "Last 30 days" },
  { value: "this-month", label: "This month" },
  { value: "last-month", label: "Last month" },
  { value: "this-year", label: "This year" },
  { value: "all-time", label: "All time" },
] as const;

export type DateRangePreset = (typeof DATE_RANGE_PRESETS)[number]["value"];

export const CALENDAR_DEFAULTS = {
  weekStartsOn: 1,
  visibleMonths: 1,
} as const;
