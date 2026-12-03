import type { Budget, Category, Goal, GoalContribution, RecurringTransaction, Transaction, Transfer, Wallet } from "../../types";
export interface AppDataState {
  transactions: Transaction[]; wallets: Wallet[]; categories: Category[]; transfers: Transfer[];
  budgets: Budget[]; goals: Goal[]; goalContributions: GoalContribution[];
  recurringTransactions: RecurringTransaction[];
}
export type AppDataAction =
  | {type:"transactions/add";payload:Transaction}|{type:"transactions/update";payload:Transaction}|{type:"transactions/delete";payload:string}
  | {type:"wallets/add";payload:Wallet}|{type:"wallets/update";payload:Wallet}|{type:"wallets/delete";payload:string}
  | {type:"categories/add";payload:Category}|{type:"categories/update";payload:Category}|{type:"categories/delete";payload:string}
  | {type:"transfers/add";payload:Transfer}|{type:"transfers/delete";payload:string}
  | {type:"budgets/add";payload:Budget}|{type:"budgets/update";payload:Budget}|{type:"budgets/delete";payload:string}
  | {type:"goals/add";payload:Goal}|{type:"goals/update";payload:Goal}|{type:"goals/delete";payload:string}
  | {type:"goalContributions/add";payload:GoalContribution}|{type:"goalContributions/delete";payload:string}
  | {type:"recurringTransactions/add";payload:RecurringTransaction}|{type:"recurringTransactions/update";payload:RecurringTransaction}|{type:"recurringTransactions/delete";payload:string}
  | {type:"app/restore";payload:AppDataState}|{type:"app/reset"};
