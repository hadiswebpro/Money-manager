import type { Category, Transaction, Wallet } from "../../../../types";
import { TransactionRow } from "../TransactionRow/TransactionRow";
import styles from "./TransactionTable.module.css";

interface TransactionTableProps {
  transactions: Transaction[];
  categories: Category[];
  wallets: Wallet[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

export function TransactionTable({ transactions, categories, wallets, onEdit, onDelete }: TransactionTableProps) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead><tr><th>Transaction</th><th>Category</th><th>Wallet</th><th>Date</th><th>Amount</th><th><span className={styles.srOnly}>Actions</span></th></tr></thead>
        <tbody>
          {transactions.map((transaction) => {
            const category = categories.find((item) => item.id === transaction.categoryId);
            const wallet = wallets.find((item) => item.id === transaction.walletId);
            return (
              <TransactionRow
                key={transaction.id}
                transaction={transaction}
                categoryName={category?.name ?? "Uncategorized"}
                categoryColor={category?.color}
                walletName={wallet?.name ?? "Wallet removed"}
                onEdit={() => onEdit(transaction)}
                onDelete={() => onDelete(transaction.id)}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
