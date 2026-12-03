export const DEFAULT_EXPENSE_CATEGORIES = [
  { id: "food", name: "Food & Dining", type: "expense", color: "#CD9390", icon: "utensils" },
  { id: "transport", name: "Transportation", type: "expense", color: "#365EA1", icon: "car-front" },
  { id: "shopping", name: "Shopping", type: "expense", color: "#831A2E", icon: "shopping-bag" },
  { id: "bills", name: "Bills & Utilities", type: "expense", color: "#2A3A55", icon: "receipt" },
  { id: "health", name: "Health", type: "expense", color: "#B09F99", icon: "heart-pulse" },
  { id: "education", name: "Education", type: "expense", color: "#3B0713", icon: "book-open" },
  { id: "entertainment", name: "Entertainment", type: "expense", color: "#9B7898", icon: "clapperboard" },
  { id: "other-expense", name: "Other", type: "expense", color: "#777D8A", icon: "circle-ellipsis" },
] as const;

export const DEFAULT_INCOME_CATEGORIES = [
  { id: "salary", name: "Salary", type: "income", color: "#365EA1", icon: "briefcase-business" },
  { id: "business", name: "Business", type: "income", color: "#831A2E", icon: "store" },
  { id: "investment", name: "Investment", type: "income", color: "#CD9390", icon: "trending-up" },
  { id: "gift", name: "Gift", type: "income", color: "#2A3A55", icon: "gift" },
  { id: "other-income", name: "Other", type: "income", color: "#B09F99", icon: "circle-ellipsis" },
] as const;
