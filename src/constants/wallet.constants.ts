export const WALLET_TYPES = {
  cash: "cash",
  bank: "bank",
  card: "card",
  savings: "savings",
  other: "other",
} as const;

export type WalletType = (typeof WALLET_TYPES)[keyof typeof WALLET_TYPES];

export const WALLET_TYPE_OPTIONS = [
  { value: WALLET_TYPES.cash, label: "Cash" },
  { value: WALLET_TYPES.bank, label: "Bank account" },
  { value: WALLET_TYPES.card, label: "Card" },
  { value: WALLET_TYPES.savings, label: "Savings" },
  { value: WALLET_TYPES.other, label: "Other" },
] as const;

export const WALLET_DEFAULTS = {
  currency: "TOMAN",
  openingBalance: 0,
} as const;
