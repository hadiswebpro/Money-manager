import { Card } from "../../components/ui/Card/Card";
import { LineChart } from "../../components/charts/LineChart/LineChart";
import { BarChart } from "../../components/charts/BarChart/BarChart";
import { DonutChart } from "../../components/charts/DonutChart/DonutChart";
import type { ChartDataPoint, TimeSeriesDataPoint } from "../../types";
import { formatCurrency } from "../../utils/currency/formatCurrency";
import { useTransactions } from "../../hooks/data/useTransactions";
import { useWallets } from "../../hooks/data/useWallets";
import { useCategories } from "../../hooks/data/useCategories";
import { useGoals } from "../../hooks/data/useGoals";
import { useGoalContributions } from "../../hooks/data/useGoalContributions";
import { DashboardHeader } from "./components/DashboardHeader/DashboardHeader";
import { BalanceCard } from "./components/BalanceCard/BalanceCard";
import { SavingsCard } from "./components/SavingsCard/SavingsCard";
import { RecentTransactions } from "./components/RecentTransactions/RecentTransactions";
import { GoalsOverview } from "./components/GoalsOverview/GoalsOverview";
import styles from "./DashboardPage.module.css";

const chartPalette = ["#831a2e", "#365ea1", "#cd9391", "#2a3a55", "#b09f99", "#6d7897"];

export function DashboardPage() {
  const { transactions } = useTransactions();
  const { wallets } = useWallets();
  const { categories } = useCategories();
  const { goals } = useGoals();
  const { totalsByGoal } = useGoalContributions();

  const income = transactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
  const expenses = transactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const balance = wallets.reduce((sum, wallet) => sum + wallet.openingBalance, 0) + transactions.reduce((sum, item) => {
    const signed = item.type === "income" ? item.amount : -item.amount;
    return sum + signed;
  }, 0);

  // Build a rolling six-month window from actual transaction dates.
  const currentMonth = new Date();
  const monthBuckets = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - (5 - index), 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    return {
      key,
      label: new Intl.DateTimeFormat("en-US", { month: "short" }).format(date),
      income: 0,
      expenses: 0,
    };
  });
  const monthLookup = new Map(monthBuckets.map((month) => [month.key, month]));

  transactions.forEach((transaction) => {
    const date = new Date(`${transaction.date}T00:00:00`);
    if (Number.isNaN(date.getTime())) return;
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const bucket = monthLookup.get(key);
    if (!bucket) return;
    if (transaction.type === "income") bucket.income += transaction.amount;
    else bucket.expenses += transaction.amount;
  });

  const cashFlowTrend: TimeSeriesDataPoint[] = monthBuckets.map((month) => ({
    date: month.label,
    value: month.income - month.expenses,
  }));
  const monthlyIncome: ChartDataPoint[] = monthBuckets.map((month) => ({ label: month.label, value: month.income }));
  const monthlyExpenses: ChartDataPoint[] = monthBuckets.map((month) => ({ label: month.label, value: month.expenses }));

  const expenseByCategory = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce<Record<string, number>>((totals, transaction) => {
      totals[transaction.categoryId || "uncategorized"] = (totals[transaction.categoryId || "uncategorized"] ?? 0) + transaction.amount;
      return totals;
    }, {});
  const categorySpending: ChartDataPoint[] = Object.entries(expenseByCategory)
    .map(([categoryId, value]) => ({
      label: categories.find((category) => category.id === categoryId)?.name ?? "Uncategorized",
      value,
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);
  const categoryTotal = categorySpending.reduce((sum, item) => sum + item.value, 0);

  return <div className={styles.page}>
    <DashboardHeader />
    <section className={styles.stats} aria-label="Financial summary">
      <BalanceCard balance={balance} walletCount={wallets.length} />
      <Card className={styles.metric}><span>Total income</span><strong className={styles.income}>{income.toLocaleString("en-US")} T</strong><small>All recorded income</small></Card>
      <Card className={styles.metric}><span>Total expenses</span><strong className={styles.expense}>{expenses.toLocaleString("en-US")} T</strong><small>All recorded expenses</small></Card>
      <SavingsCard income={income} expenses={expenses} />
    </section>

    <section className={styles.charts} aria-label="Financial analytics">
      <Card className={styles.chartCard}>
        <header className={styles.chartHeading}>
          <div><h2>Cash flow trend</h2><p>Monthly income minus expenses · last 6 months</p></div>
          <span className={styles.chartIcon}>↗</span>
        </header>
        <div className={styles.chartSummary}>
          <strong>{formatCurrency(cashFlowTrend.reduce((sum, point) => sum + point.value, 0))}</strong>
          <span>Net cash flow in this period</span>
        </div>
        {transactions.length === 0
          ? <p className={styles.chartEmpty}>Add transactions to see your cash flow trend.</p>
          : <LineChart data={cashFlowTrend} color="#831a2e" />}
      </Card>

      <Card className={styles.chartCard}>
        <header className={styles.chartHeading}>
          <div><h2>Spending by category</h2><p>Where your money goes</p></div>
          <span className={styles.chartIcon}>◉</span>
        </header>
        <div className={styles.chartSummary}>
          <strong>{formatCurrency(categoryTotal)}</strong>
          <span>Total expenses by category</span>
        </div>
        {categorySpending.length === 0
          ? <p className={styles.chartEmpty}>No expense transactions yet. Your category chart will appear here.</p>
          : <DonutChart data={categorySpending} colors={chartPalette} centerLabel="Expenses" centerValue={categoryTotal.toLocaleString("en-US")} />}
      </Card>

      <Card className={`${styles.chartCard} ${styles.comparisonCard}`}>
        <header className={styles.chartHeading}>
          <div><h2>Monthly comparison</h2><p>Income and expenses across the last 6 months</p></div>
          <span className={styles.chartIcon}>▥</span>
        </header>
        <div className={styles.chartLegend}>
          <span><i className={styles.incomeKey} />Income</span>
          <span><i className={styles.expenseKey} />Expenses</span>
        </div>
        <div className={styles.barComparison}>
          <div><h3>Income</h3><BarChart data={monthlyIncome} color="#365ea1" /></div>
          <div><h3>Expenses</h3><BarChart data={monthlyExpenses} color="#831a2e" /></div>
        </div>
      </Card>
    </section>

    <section className={styles.lower}>
      <RecentTransactions transactions={transactions} categories={categories} wallets={wallets} />
      <div className={styles.side}>
        <Card className={styles.walletCard}><header><h2>Your wallets</h2><p>Balances by account</p></header>
          {wallets.length === 0 ? <p className={styles.walletEmpty}>No wallets yet. Create your first wallet to get started.</p> :
            wallets.map((wallet) => <div className={styles.walletLine} key={wallet.id}><span className={styles.walletDot} style={{ background: wallet.color ?? "#831A2E" }} /><span><strong>{wallet.name}</strong><small>{wallet.type}</small></span><b>{wallet.openingBalance.toLocaleString("en-US")} T</b></div>)}
        </Card>
        <GoalsOverview goals={goals} totalsByGoal={totalsByGoal} />
      </div>
    </section>
  </div>;
}
