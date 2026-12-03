export const VALIDATION_LIMITS = {
  titleMinLength: 2,
  titleMaxLength: 80,
  noteMaxLength: 500,
  categoryNameMaxLength: 40,
  walletNameMaxLength: 40,
  amountMin: 0,
  amountMax: Number.MAX_SAFE_INTEGER,
} as const;

export const VALIDATION_MESSAGES = {
  required: "This field is required.",
  invalidAmount: "Enter a valid amount greater than zero.",
  invalidDate: "Choose a valid date.",
  duplicateName: "This name is already in use.",
  walletRequired: "Choose a wallet.",
  categoryRequired: "Choose a category.",
} as const;
