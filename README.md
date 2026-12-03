# Moneta — Money Manager

A responsive personal-finance application built with React, TypeScript and Vite.

## Features
- Dashboard: total balances, income, expenses, net savings, spending breakdown, recent activity and goal progress.
- Transactions: create, edit, delete, search and filter income and expenses.
- Wallets: multiple accounts, opening balances, derived balances and wallet-to-wallet transfers.
- Categories: separate income and expense categories, including editable custom categories and protected defaults.
- Budgets: weekly, monthly and custom date ranges, category limits and progress alerts.
- Goals: savings targets, dates, progress and contribution history.
- Recurring schedules: daily, weekly, monthly and yearly transaction templates with pause/resume.
- Reports: financial totals and CSV export.
- Calendar: transaction activity grouped by date.
- Settings: dark/light appearance, JSON backup and restore.
- Local persistence: data is stored in this browser using localStorage.

## Architecture
- React Context + useReducer for shared app data.
- Domain models in `src/types`; data access through dedicated hooks in `src/hooks/data`.
- Reusable components in `src/components`; feature pages/components/modals are separated under `src/features`.
- Amounts are stored as whole Toman values.
- Wallet balances derive from opening balance, income, expenses and transfers. Transfers do not affect income/expense totals.

## Getting started
```bash
npm install
npm run dev
npm run build
```

## Important limitations
Recurring schedules are templates only; transactions are not auto-posted yet. Data is local to this browser and is not synchronized to a server. Reports are currently all-time summaries with CSV export; PDF and period-comparison reporting are not implemented yet.
