import type { Category, Transaction, Wallet } from "../../../../types";
import { TransactionRow } from "../TransactionRow/TransactionRow";
import styles from "./TransactionTable.module.css";
import { useLanguage } from "../../../../contexts/LanguageContext/useLanguage";

interface TransactionTableProps {
  transactions: Transaction[];
  categories: Category[];
  wallets: Wallet[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

export function TransactionTable({ transactions, categories, wallets, onEdit, onDelete }: TransactionTableProps) {
  const { isPersian } = useLanguage();
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead><tr><th>{isPersian ? "عنوان" : "Transaction"}</th><th>{isPersian ? "دسته‌بندی" : "Category"}</th><th>{isPersian ? "کیف پول" : "Wallet"}</th><th>{isPersian ? "تاریخ" : "Date"}</th><th>{isPersian ? "مبلغ" : "Amount"}</th><th><span className={styles.srOnly}>{isPersian ? "عملیات" : "Actions"}</span></th></tr></thead>
        <tbody>
          {transactions.map((transaction) => {
            const category = categories.find((item) => item.id === transaction.categoryId);
            const wallet = wallets.find((item) => item.id === transaction.walletId);
            return (
              <TransactionRow
                key={transaction.id}
                transaction={transaction}
                categoryName={category?.name ?? (isPersian ? "بدون دسته‌بندی" : "Uncategorized")}
                categoryColor={category?.color}
                walletName={wallet?.name ?? (isPersian ? "کیف پول حذف‌شده" : "Wallet removed")}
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
