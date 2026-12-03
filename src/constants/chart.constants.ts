export const CHART_DEFAULTS = {
  animationDuration: 450,
  currencyDecimals: 0,
  tooltipCursor: false,
} as const;

export const CHART_COLORS = {
  income: "#365EA1",
  expense: "#831A2E",
  savings: "#CD9390",
  budget: "#2A3A55",
  muted: "#B09F99",
  grid: "rgba(176, 159, 153, 0.16)",
} as const;

export const CHART_PERIOD_OPTIONS = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
] as const;
