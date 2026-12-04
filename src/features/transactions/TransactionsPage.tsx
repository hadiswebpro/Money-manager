import { useMemo, useState } from "react";
import type { Transaction } from "../../types";
import { Button } from "../../components/ui/Button/Button";
import { Card } from "../../components/ui/Card/Card";
import { TransactionModal } from "./modals/TransactionModal";
import { TransactionEditModal } from "./modals/TransactionEditModal";
import { TransactionToolbar } from "./components/TransactionToolbar/TransactionToolbar";
import { TransactionTable } from "./components/TransactionTable/TransactionTable";
import { useTransactions } from "../../hooks/data/useTransactions";
import { useCategories } from "../../hooks/data/useCategories";
import { useWallets } from "../../hooks/data/useWallets";
import styles from "./TransactionsPage.module.css";

export function TransactionsPage() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useTransactions();
  const { categories } = useCategories();
  const { wallets } = useWallets();
  const [createOpen, setCreateOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const rows = useMemo(() => transactions
    .filter((item) => (filter === "all" || item.type === filter)
      && item.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
      && (!fromDate || item.date >= fromDate)
      && (!toDate || item.date <= toDate))
    .sort((a, b) => b.date.localeCompare(a.date)), [transactions, filter, query, fromDate, toDate]);

  function handleDelete(id: string) {
    if (window.confirm("Delete this transaction? This action cannot be undone.")) deleteTransaction(id);
  }

  return (
    <main className={styles.page}>
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>MONEY IN · MONEY OUT</p>
          <h1>Transactions</h1>
          <p className={styles.subtitle}>Every movement, in one place.</p>
          {wallets.length === 0 && <p className={styles.subtitle}>Create a wallet first in Wallets, then you can add transactions.</p>}
        </div>
        <Button onClick={() => setCreateOpen(true)} disabled={wallets.length === 0}>＋ Add transaction</Button>
      </header>

      <section className={styles.summary} aria-label="Transaction summary">
        <Card className={styles.summaryCard}>
          <span>Total records</span><strong>{transactions.length.toLocaleString("en-US")}</strong>
        </Card>
        <Card className={styles.summaryCard}>
          <span>Showing</span><strong>{rows.length.toLocaleString("en-US")}</strong>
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
            <strong>{transactions.length === 0 ? "No transactions yet" : "No transactions found"}</strong>
            <p>{wallets.length === 0 ? "Add a wallet before recording income or expenses." : transactions.length === 0 ? "Add your first income or expense to see it here." : "Try changing your search or filters."}</p>
            {transactions.length === 0 && wallets.length > 0 && <Button onClick={() => setCreateOpen(true)}>Add your first transaction</Button>}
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
    </main>
  );
}
