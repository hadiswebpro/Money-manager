import type { Transaction } from "../../../../types";
import { formatCurrency } from "../../../../utils/currency/formatCurrency";
import styles from "./TransactionRow.module.css";
import { useLanguage } from "../../../../contexts/LanguageContext/useLanguage";

interface TransactionRowProps {
  transaction: Transaction;
  categoryName: string;
  categoryColor?: string;
  walletName: string;
  onEdit: () => void;
  onDelete: () => void;
}

export function TransactionRow({ transaction, categoryName, categoryColor, walletName, onEdit, onDelete }: TransactionRowProps) {
  const { isPersian } = useLanguage();
  return (
    <tr className={styles.row}>
      <td className={styles.transactionCell}>
        <strong>{transaction.title}</strong>
        {transaction.note && <small>{transaction.note}</small>}
      </td>
      <td><span className={styles.category}><i style={{ backgroundColor: categoryColor ?? "#2A3A55" }} />{categoryName}</span></td>
      <td className={styles.wallet}>{walletName}</td>
      <td className={styles.date}>{transaction.date}</td>
      <td className={transaction.type === "income" ? styles.income : styles.expense}>
        {transaction.type === "income" ? "+" : "−"}{formatCurrency(transaction.amount)}
      </td>
      <td>
        <div className={styles.actions}>
          <button type="button" className={styles.edit} onClick={onEdit}>{isPersian ? "ویرایش" : "Edit"}</button>
          <button type="button" className={styles.delete} onClick={onDelete}>{isPersian ? "حذف" : "Delete"}</button>
        </div>
      </td>
    </tr>
  );
}
