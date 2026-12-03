# Moneta — Money Manager

A responsive personal finance dashboard built with React, TypeScript and Vite.

## Current features
- Dark-first responsive dashboard and collapsible navigation
- Transactions: create, edit, delete, search and filter
- Wallets: opening balances, derived balances and wallet-to-wallet transfers
- Categories: income and expense categories with default categories
- Monthly budgets with category-specific spending progress
- Savings goals with contribution history
- Reports summary and CSV export
- Activity calendar view
- Light/dark appearance toggle
- Browser-local persistence, JSON backup and restore

## Architecture
- React Context + useReducer for shared app data
- Domain types in `src/types`
- Data hooks in `src/hooks/data`
- Reusable UI primitives in `src/components/ui`
- Feature pages and their own components under `src/features`
- Feature-specific dialogs live in their own `modals` folders
- Wallet balances are derived from opening balance, transactions and transfers. Transfers do not affect income/expense totals.

## Getting started
```bash
npm install
npm run dev
```

Production build:
```bash
npm run build
```

## Data and privacy
All app data is kept in the current browser's local storage. It is not synced to a server. Export a JSON backup before clearing browser data. Amounts are stored as whole Toman values.

## Roadmap
Recurring transaction scheduling, complete reporting periods, richer chart types, advanced calendar interactions, PDF export and automated tests are not implemented yet.
