export const TRANSACTION_TYPES = {
  income: "income",
  expense: "expense",
} as const;

export type TransactionTypeKey = keyof typeof TRANSACTION_TYPES;

export const TRANSACTION_TYPE_OPTIONS = [
  { value: TRANSACTION_TYPES.income, label: "Income" },
  { value: TRANSACTION_TYPES.expense, label: "Expense" },
] as const;

export const TRANSACTION_SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "amount-high", label: "Highest amount" },
  { value: "amount-low", label: "Lowest amount" },
] as const;

export const TRANSACTION_DEFAULTS = {
  note: "",
  sortBy: "newest",
  pageSize: 10,
} as const;
