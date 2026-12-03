export const THEME_COLORS = {
  rose: "#CD9390",
  red: "#831A2E",
  redDeep: "#3B0713",
  background: "#1D1F22",
  blue: "#365EA1",
  blueDeep: "#2A3A55",
  muted: "#B09F99",
  text: "#F5EFED",
} as const;

export const THEME_MODES = ["dark", "light", "system"] as const;
export type ThemeMode = (typeof THEME_MODES)[number];

export const THEME_STORAGE_KEY = "money-manager:theme";

export const THEME_CSS_VARIABLES = {
  background: "--bg",
  surface: "--surface",
  surfaceRaised: "--surface-raised",
  surfaceSoft: "--surface-soft",
  border: "--border",
  text: "--text",
  muted: "--muted",
  rose: "--rose",
  red: "--red",
  redDeep: "--red-deep",
  blue: "--blue",
  blueDeep: "--blue-deep",
  success: "--green",
  danger: "--danger",
  shadow: "--shadow",
} as const;
