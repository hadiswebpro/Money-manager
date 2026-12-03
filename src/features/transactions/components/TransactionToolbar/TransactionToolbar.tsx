import styles from "./TransactionToolbar.module.css";

interface TransactionToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  filter: string;
  onFilterChange: (value: string) => void;
  fromDate: string;
  onFromDateChange: (value: string) => void;
  toDate: string;
  onToDateChange: (value: string) => void;
}

export function TransactionToolbar({ query, onQueryChange, filter, onFilterChange, fromDate, onFromDateChange, toDate, onToDateChange }: TransactionToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <label className={styles.search}>
        <span aria-hidden="true">⌕</span>
        <input aria-label="Search transactions" placeholder="Search transactions..." value={query} onChange={(event) => onQueryChange(event.target.value)} />
      </label>
      <select aria-label="Filter by transaction type" value={filter} onChange={(event) => onFilterChange(event.target.value)}>
        <option value="all">All activity</option><option value="income">Income</option><option value="expense">Expenses</option>
      </select>
      <label className={styles.dateField}><span>From</span><input aria-label="From date" type="date" value={fromDate} onChange={(event) => onFromDateChange(event.target.value)} /></label>
      <label className={styles.dateField}><span>To</span><input aria-label="To date" type="date" value={toDate} onChange={(event) => onToDateChange(event.target.value)} /></label>
      <button type="button" className={styles.reset} onClick={() => { onQueryChange(""); onFilterChange("all"); onFromDateChange(""); onToDateChange(""); }}>Reset filters</button>
    </div>
  );
}
