export const STORAGE_KEYS = {
  transactions: "money-manager:transactions",
  wallets: "money-manager:wallets",
  categories: "money-manager:categories",
  transfers: "money-manager:transfers",
  budgets: "money-manager:budgets",
  goals: "money-manager:goals",
  goalContributions: "money-manager:goal-contributions",
  recurringTransactions: "money-manager:recurring-transactions",
  settings: "money-manager:settings",
  theme: "money-manager:theme",
  schemaVersion: "money-manager:schema-version",
} as const;

export const STORAGE_SCHEMA_VERSION = 1;
export const BACKUP_FILE_PREFIX = "money-manager-backup";
export const BACKUP_FILE_EXTENSION = ".json";
