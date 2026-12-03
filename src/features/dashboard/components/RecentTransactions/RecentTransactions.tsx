import type { Category, Transaction, Wallet } from "../../../../types";
import { Card } from "../../../../components/ui/Card/Card";
import { formatCurrency } from "../../../../utils/currency/formatCurrency";
import styles from "./RecentTransactions.module.css";

interface RecentTransactionsProps { transactions: Transaction[]; categories: Category[]; wallets: Wallet[]; }

export function RecentTransactions({ transactions, categories, wallets }: RecentTransactionsProps) {
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  return <Card className={styles.card}>
    <header className={styles.heading}><div><h2>Recent activity</h2><p>Your latest transactions</p></div><span className={styles.count}>{transactions.length} total</span></header>
    {recent.length === 0 ? <div className={styles.empty}><strong>Your story starts here</strong><p>Add a wallet, then record your first transaction.</p></div> :
      <ul className={styles.list}>{recent.map((transaction) => {
        const category = categories.find((item) => item.id === transaction.categoryId);
        const wallet = wallets.find((item) => item.id === transaction.walletId);
        return <li className={styles.row} key={transaction.id}>
          <span className={styles.categoryIcon} style={{ backgroundColor: category?.color ?? "#2A3A55" }}>{category?.icon ?? "◈"}</span>
          <span className={styles.details}><strong>{transaction.title}</strong><small>{category?.name ?? "Uncategorized"}{wallet ? ` · ${wallet.name}` : ""} · {transaction.date}</small></span>
          <strong className={transaction.type === "income" ? styles.income : styles.expense}>{transaction.type === "income" ? "+" : "−"}{formatCurrency(transaction.amount)}</strong>
        </li>;
      })}</ul>}
  </Card>;
}
