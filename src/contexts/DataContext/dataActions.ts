import type { AppDataAction, AppDataState } from "./types";
import type {
  Budget, Category, Goal, GoalContribution, RecurringTransaction,
  Transaction, Transfer, Wallet,
} from "../../types";

export const dataActions = {
  addTransaction: (payload: Transaction): AppDataAction => ({ type: "transactions/add", payload }),
  updateTransaction: (payload: Transaction): AppDataAction => ({ type: "transactions/update", payload }),
  deleteTransaction: (id: string): AppDataAction => ({ type: "transactions/delete", payload: id }),
  addWallet: (payload: Wallet): AppDataAction => ({ type: "wallets/add", payload }),
  updateWallet: (payload: Wallet): AppDataAction => ({ type: "wallets/update", payload }),
  deleteWallet: (id: string): AppDataAction => ({ type: "wallets/delete", payload: id }),
  addCategory: (payload: Category): AppDataAction => ({ type: "categories/add", payload }),
  updateCategory: (payload: Category): AppDataAction => ({ type: "categories/update", payload }),
  deleteCategory: (id: string): AppDataAction => ({ type: "categories/delete", payload: id }),
  addTransfer: (payload: Transfer): AppDataAction => ({ type: "transfers/add", payload }),
  deleteTransfer: (id: string): AppDataAction => ({ type: "transfers/delete", payload: id }),
  addBudget: (payload: Budget): AppDataAction => ({ type: "budgets/add", payload }),
  updateBudget: (payload: Budget): AppDataAction => ({ type: "budgets/update", payload }),
  deleteBudget: (id: string): AppDataAction => ({ type: "budgets/delete", payload: id }),
  addGoal: (payload: Goal): AppDataAction => ({ type: "goals/add", payload }),
  updateGoal: (payload: Goal): AppDataAction => ({ type: "goals/update", payload }),
  deleteGoal: (id: string): AppDataAction => ({ type: "goals/delete", payload: id }),
  addGoalContribution: (payload: GoalContribution): AppDataAction => ({ type: "goalContributions/add", payload }),
  deleteGoalContribution: (id: string): AppDataAction => ({ type: "goalContributions/delete", payload: id }),
  addRecurringTransaction: (payload: RecurringTransaction): AppDataAction => ({ type: "recurringTransactions/add", payload }),
  updateRecurringTransaction: (payload: RecurringTransaction): AppDataAction => ({ type: "recurringTransactions/update", payload }),
  deleteRecurringTransaction: (id: string): AppDataAction => ({ type: "recurringTransactions/delete", payload: id }),
  restore: (payload: AppDataState): AppDataAction => ({ type: "app/restore", payload }),
  reset: (): AppDataAction => ({ type: "app/reset" }),
} as const;
