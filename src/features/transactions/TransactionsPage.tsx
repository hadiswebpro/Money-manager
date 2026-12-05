import { useMemo, useState } from "react";
import type { Transaction } from "../../types";
import { Button } from "../../components/ui/Button/Button";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog/ConfirmDialog";
import { Card } from "../../components/ui/Card/Card";
import { TransactionModal } from "./modals/TransactionModal";
import { TransactionEditModal } from "./modals/TransactionEditModal";
import { TransactionToolbar } from "./components/TransactionToolbar/TransactionToolbar";
import { TransactionTable } from "./components/TransactionTable/TransactionTable";
import { useTransactions } from "../../hooks/data/useTransactions";
import { useCategories } from "../../hooks/data/useCategories";
import { useWallets } from "../../hooks/data/useWallets";
import styles from "./TransactionsPage.module.css";
import { useLanguage } from "../../contexts/LanguageContext/useLanguage";

export function TransactionsPage() {
  const { isPersian } = useLanguage();
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useTransactions();
  const { categories } = useCategories();
  const { wallets } = useWallets();
  const [createOpen, setCreateOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const rows = useMemo(() => transactions
    .filter((item) => (filter === "all" || item.type === filter)
      && item.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
      && (!fromDate || item.date >= fromDate)
      && (!toDate || item.date <= toDate))
    .sort((a, b) => b.date.localeCompare(a.date)), [transactions, filter, query, fromDate, toDate]);

  function handleDelete(id: string) { setDeleteId(id); }

  return (
    <main className={styles.page}>
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>{isPersian ? "ورودی و خروجی پول" : "MONEY IN · MONEY OUT"}</p>
          <h1>{isPersian ? "تراکنش‌ها" : "Transactions"}</h1>
          <p className={styles.subtitle}>{isPersian ? "تمام جابه‌جایی‌های مالی در یک‌جا." : "Every movement, in one place."}</p>
          {wallets.length === 0 && <p className={styles.subtitle}>{isPersian ? "ابتدا در بخش کیف پول‌ها یک کیف پول بسازید؛ سپس می‌توانید تراکنش ثبت کنید." : "Create a wallet first in Wallets, then you can add transactions."}</p>}
        </div>
        <Button onClick={() => setCreateOpen(true)} disabled={wallets.length === 0}>{isPersian ? "＋ افزودن تراکنش" : "＋ Add transaction"}</Button>
      </header>

      <section className={styles.summary} aria-label="Transaction summary">
        <Card className={styles.summaryCard}>
          <span>{isPersian ? "تعداد کل تراکنش‌ها" : "Total records"}</span><strong>{transactions.length.toLocaleString("en-US")}</strong>
        </Card>
        <Card className={styles.summaryCard}>
          <span>{isPersian ? "تعداد نمایش‌داده‌شده" : "Showing"}</span><strong>{rows.length.toLocaleString("en-US")}</strong>
        </Card>
      </section>

      <Card className={styles.content}>
        <TransactionToolbar
          query={query} onQueryChange={setQuery}
          filter={filter} onFilterChange={setFilter}
          fromDate={fromDate} onFromDateChange={setFromDate}
          toDate={toDate} onToDateChange={setToDate}
        />
        {rows.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">↗</span>
            <strong>{transactions.length === 0 ? (isPersian ? "هنوز تراکنشی ثبت نشده" : "No transactions yet") : (isPersian ? "تراکنشی پیدا نشد" : "No transactions found")}</strong>
            <p>{wallets.length === 0 ? (isPersian ? "پیش از ثبت درآمد یا هزینه، یک کیف پول بسازید." : "Add a wallet before recording income or expenses.") : transactions.length === 0 ? (isPersian ? "اولین درآمد یا هزینه‌تان را ثبت کنید تا اینجا نمایش داده شود." : "Add your first income or expense to see it here.") : (isPersian ? "عبارت جست‌وجو یا فیلترها را تغییر دهید." : "Try changing your search or filters.")}</p>
            {transactions.length === 0 && wallets.length > 0 && <Button onClick={() => setCreateOpen(true)}>{isPersian ? "ثبت اولین تراکنش" : "Add your first transaction"}</Button>}
          </div>
        ) : (
          <TransactionTable transactions={rows} categories={categories} wallets={wallets} onEdit={setEditing} onDelete={handleDelete} />
        )}
      </Card>

      <TransactionModal open={createOpen} onClose={() => setCreateOpen(false)} onSave={addTransaction} />
      <TransactionEditModal
        key={editing?.id ?? "no-transaction"}
        transaction={editing}
        onClose={() => setEditing(null)}
        onSave={updateTransaction}
      />
      <ConfirmDialog open={!!deleteId} title={isPersian ? "حذف تراکنش" : "Delete transaction"} description={isPersian ? "از حذف این تراکنش مطمئن هستید؟ این کار قابل بازگشت نیست." : "Are you sure you want to delete this transaction? This action cannot be undone."} confirmLabel={isPersian ? "حذف" : "Delete"} onCancel={() => setDeleteId(null)} onConfirm={() => { if (deleteId) deleteTransaction(deleteId); setDeleteId(null); }} />
    </main>
  );
}
